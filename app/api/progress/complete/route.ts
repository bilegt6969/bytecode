import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/prisma'

export async function POST(request: Request) {
  const session = await auth()
  if (!session?.user?.id) {
    return NextResponse.json({ error: 'You must be signed in.' }, { status: 401 })
  }

  try {
    const payload: unknown = await request.json()
    if (
      typeof payload !== 'object' ||
      payload === null ||
      !('nodeId' in payload) ||
      typeof payload.nodeId !== 'string' ||
      payload.nodeId.length > 191 ||
      !('code' in payload) ||
      typeof payload.code !== 'string' ||
      payload.code.length > 100_000
    ) {
      return NextResponse.json({ error: 'Invalid progress submission.' }, { status: 400 })
    }

    const { nodeId, code } = payload
    const userId = session.user.id

    // Get the node to determine XP reward
    const node = await prisma.node.findUnique({
      where: { id: nodeId },
      include: { lesson: true },
    })

    if (!node) {
      return NextResponse.json({ error: 'Node not found' }, { status: 404 })
    }

    // Check if already completed
    const existingProgress = await prisma.userProgress.findUnique({
      where: {
        userId_nodeId: {
          userId,
          nodeId,
        },
      },
    })

    if (existingProgress?.completed) {
      return NextResponse.json({
        message: 'Already completed',
        xpEarned: existingProgress.xpEarned,
      })
    }

    // Calculate XP based on node type
    let xpEarned = node.xpReward
    if (node.type === 'QUIZ') {
      xpEarned = 5
    } else if (node.isBoss) {
      xpEarned = 100
    }

    // Create or update progress
    const progress = await prisma.userProgress.upsert({
      where: {
        userId_nodeId: {
          userId,
          nodeId,
        },
      },
      update: {
        completed: true,
        completedAt: new Date(),
        xpEarned,
      },
      create: {
        userId,
        nodeId,
        trackId: node.trackId,
        completed: true,
        completedAt: new Date(),
        xpEarned,
      },
    })

    // Save submission
    await prisma.submission.create({
      data: {
        userId,
        nodeId,
        code,
        passed: true,
      },
    })

    // Update streak
    const streak = await prisma.streak.findUnique({
      where: { userId },
    })

    const today = new Date()
    today.setHours(0, 0, 0, 0)

    if (streak) {
      const lastActive = new Date(streak.lastActiveAt)
      lastActive.setHours(0, 0, 0, 0)
      
      const daysDiff = Math.floor(
        (today.getTime() - lastActive.getTime()) / (1000 * 60 * 60 * 24)
      )

      if (daysDiff === 0) {
        // Same day, no change
      } else if (daysDiff === 1) {
        // Consecutive day
        await prisma.streak.update({
          where: { userId },
          data: {
            currentStreak: streak.currentStreak + 1,
            longestStreak: Math.max(streak.longestStreak, streak.currentStreak + 1),
            lastActiveAt: new Date(),
          },
        })
      } else {
        // Streak broken
        await prisma.streak.update({
          where: { userId },
          data: {
            currentStreak: 1,
            lastActiveAt: new Date(),
          },
        })
      }
    } else {
      // First time
      await prisma.streak.create({
        data: {
          userId,
          currentStreak: 1,
          longestStreak: 1,
          lastActiveAt: new Date(),
        },
      })
    }

    // Check for achievements
    const totalXP = await prisma.userProgress.aggregate({
      where: { userId, completed: true },
      _sum: { xpEarned: true },
    })

    const achievements = []
    
    // First lesson achievement
    if (totalXP._sum.xpEarned && totalXP._sum.xpEarned >= 15) {
      const firstLesson = await prisma.userAchievement.findUnique({
        where: {
          userId_achievementId: {
            userId,
            achievementId: 'first-lesson',
          },
        },
      })
      
      if (!firstLesson) {
        await prisma.userAchievement.create({
          data: {
            userId,
            achievementId: 'first-lesson',
          },
        })
        achievements.push('first-lesson')
      }
    }

    // XP achievement
    if (totalXP._sum.xpEarned && totalXP._sum.xpEarned >= 1000) {
      const xpAchievement = await prisma.userAchievement.findUnique({
        where: {
          userId_achievementId: {
            userId,
            achievementId: 'xp-1000',
          },
        },
      })
      
      if (!xpAchievement) {
        await prisma.userAchievement.create({
          data: {
            userId,
            achievementId: 'xp-1000',
          },
        })
        achievements.push('xp-1000')
      }
    }

    // Boss project achievement
    if (node.isBoss) {
      const bossAchievement = await prisma.userAchievement.findUnique({
        where: {
          userId_achievementId: {
            userId,
            achievementId: 'boss-project',
          },
        },
      })
      
      if (!bossAchievement) {
        await prisma.userAchievement.create({
          data: {
            userId,
            achievementId: 'boss-project',
          },
        })
        achievements.push('boss-project')
      }
    }

    return NextResponse.json({
      success: true,
      xpEarned,
      achievements,
    })
  } catch (error) {
    console.error('Progress completion error:', error)
    return NextResponse.json(
      { error: 'Failed to complete progress' },
      { status: 500 }
    )
  }
}
