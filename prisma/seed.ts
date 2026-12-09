import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // Create tracks
  const pythonAITrack = await prisma.track.upsert({
    where: { name: 'python-for-ai' },
    update: {},
    create: {
      name: 'python-for-ai',
      title: 'Python for AI',
      description: 'Learn Python fundamentals and build AI applications',
      icon: '🤖',
      color: '#3B82F6',
      order: 1,
    },
  })

  const webDevTrack = await prisma.track.upsert({
    where: { name: 'web-development' },
    update: {},
    create: {
      name: 'web-development',
      title: 'Web Development',
      description: 'Build modern web applications with HTML, CSS, and JavaScript',
      icon: '🌐',
      color: '#10B981',
      order: 2,
    },
  })

  const mobileDevTrack = await prisma.track.upsert({
    where: { name: 'mobile-development' },
    update: {},
    create: {
      name: 'mobile-development',
      title: 'Mobile Development',
      description: 'Create mobile apps with React Native',
      icon: '📱',
      color: '#8B5CF6',
      order: 3,
    },
  })

  // Create nodes for Python for AI track
  const pythonNodes = [
    {
      trackId: pythonAITrack.id,
      title: 'Variables & Data Types',
      description: 'Learn about Python variables and basic data types',
      type: 'LESSON' as const,
      order: 1,
      xpReward: 15,
      positionX: 100,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Strings & Print',
      description: 'Working with strings and output',
      type: 'LESSON' as const,
      order: 2,
      xpReward: 15,
      positionX: 200,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Numbers & Math',
      description: 'Arithmetic operations and number types',
      type: 'LESSON' as const,
      order: 3,
      xpReward: 15,
      positionX: 300,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Lists',
      description: 'Introduction to Python lists',
      type: 'LESSON' as const,
      order: 4,
      xpReward: 15,
      positionX: 400,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Dictionaries',
      description: 'Key-value pairs in Python',
      type: 'LESSON' as const,
      order: 5,
      xpReward: 15,
      positionX: 500,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Conditionals',
      description: 'If statements and boolean logic',
      type: 'LESSON' as const,
      order: 6,
      xpReward: 15,
      positionX: 600,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Loops',
      description: 'For and while loops',
      type: 'LESSON' as const,
      order: 7,
      xpReward: 15,
      positionX: 700,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Functions',
      description: 'Creating reusable functions',
      type: 'LESSON' as const,
      order: 8,
      xpReward: 15,
      positionX: 800,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Classes & Objects',
      description: 'Object-oriented programming basics',
      type: 'LESSON' as const,
      order: 9,
      xpReward: 15,
      positionX: 900,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'File I/O',
      description: 'Reading and writing files',
      type: 'LESSON' as const,
      order: 10,
      xpReward: 15,
      positionX: 1000,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Quiz: Python Basics',
      description: 'Test your Python knowledge',
      type: 'QUIZ' as const,
      order: 11,
      xpReward: 5,
      positionX: 1100,
      positionY: 100,
    },
    {
      trackId: pythonAITrack.id,
      title: 'Boss Project: Calculator',
      description: 'Build a fully functional calculator',
      type: 'BOSS_PROJECT' as const,
      order: 12,
      xpReward: 100,
      isBoss: true,
      positionX: 1200,
      positionY: 100,
    },
  ]

  // Create nodes for Web Development track (HTML/CSS/JS)
  const webDevNodes = [
    {
      trackId: webDevTrack.id,
      title: 'HTML Introduction',
      description: 'Learn the basics of HTML structure',
      type: 'LESSON' as const,
      order: 1,
      xpReward: 15,
      positionX: 100,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'HTML Headings',
      description: 'Create headings with h1-h6 tags',
      type: 'LESSON' as const,
      order: 2,
      xpReward: 15,
      positionX: 200,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'HTML Paragraphs',
      description: 'Add text content with p tags',
      type: 'LESSON' as const,
      order: 3,
      xpReward: 15,
      positionX: 300,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'HTML Links',
      description: 'Create links with a tags',
      type: 'LESSON' as const,
      order: 4,
      xpReward: 15,
      positionX: 400,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'HTML Images',
      description: 'Add images with img tags',
      type: 'LESSON' as const,
      order: 5,
      xpReward: 15,
      positionX: 500,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'HTML Lists',
      description: 'Create ordered and unordered lists',
      type: 'LESSON' as const,
      order: 6,
      xpReward: 15,
      positionX: 600,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'CSS Basics',
      description: 'Style your HTML with CSS',
      type: 'LESSON' as const,
      order: 7,
      xpReward: 15,
      positionX: 700,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'CSS Colors',
      description: 'Add colors to your elements',
      type: 'LESSON' as const,
      order: 8,
      xpReward: 15,
      positionX: 800,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'CSS Layout',
      description: 'Position and layout elements',
      type: 'LESSON' as const,
      order: 9,
      xpReward: 15,
      positionX: 900,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'JavaScript Basics',
      description: 'Add interactivity with JavaScript',
      type: 'LESSON' as const,
      order: 10,
      xpReward: 15,
      positionX: 1000,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'Quiz: Web Basics',
      description: 'Test your web development knowledge',
      type: 'QUIZ' as const,
      order: 11,
      xpReward: 5,
      positionX: 1100,
      positionY: 100,
    },
    {
      trackId: webDevTrack.id,
      title: 'Boss Project: Personal Website',
      description: 'Build your first personal website',
      type: 'BOSS_PROJECT' as const,
      order: 12,
      xpReward: 100,
      isBoss: true,
      positionX: 1200,
      positionY: 100,
    },
  ]

  for (const nodeData of pythonNodes) {
    const node = await prisma.node.upsert({
      where: {
        trackId_order: {
          trackId: nodeData.trackId,
          order: nodeData.order,
        },
      },
      update: {},
      create: nodeData,
    })

    // Create lesson for LESSON nodes
    if (nodeData.type === 'LESSON') {
      await prisma.lesson.upsert({
        where: { nodeId: node.id },
        update: {},
        create: {
          nodeId: node.id,
          learnContent: `Learn about ${node.title.toLowerCase()}. This lesson covers the fundamentals and best practices.`,
          tryContent: 'What is the correct syntax for this concept?',
          tryAnswer: 'correct',
          starterCode: `# Starter code for ${node.title}\n# Write your code here\n`,
          testCases: JSON.stringify([
            { input: '', expected: '', description: 'Basic test' },
          ]),
        },
      })
    }
  }

  // Create web development nodes and lessons
  for (const nodeData of webDevNodes) {
    const node = await prisma.node.upsert({
      where: {
        trackId_order: {
          trackId: nodeData.trackId,
          order: nodeData.order,
        },
      },
      update: {},
      create: nodeData,
    })

    // Create lesson for LESSON nodes with HTML-specific content
    if (nodeData.type === 'LESSON') {
      const htmlLessons: Record<string, any> = {
        'HTML Introduction': {
          learnContent: 'HTML (HyperText Markup Language) is the standard markup language for creating web pages. It describes the structure of a web page using elements and tags.',
          tryContent: 'What does HTML stand for?',
          tryAnswer: 'hypertext markup language',
          starterHTML: '<!DOCTYPE html>\n<html>\n<head>\n  <title>My First Page</title>\n</head>\n<body>\n  <!-- Add your content here -->\n</body>\n</html>',
          starterCSS: '',
          starterJS: '',
          testCases: JSON.stringify([
            { selector: '<html', expected: '<html', description: 'HTML tag present' },
            { selector: '<body', expected: '<body', description: 'Body tag present' },
          ]),
        },
        'HTML Headings': {
          learnContent: 'HTML headings are defined with the <h1> to <h6> tags. <h1> defines the most important heading, and <h6> defines the least important.',
          tryContent: 'Which tag creates the largest heading?',
          tryAnswer: 'h1',
          starterHTML: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Headings</title>\n</head>\n<body>\n  <!-- Add a heading here -->\n</body>\n</html>',
          starterCSS: '',
          starterJS: '',
          testCases: JSON.stringify([
            { selector: '<h1', expected: '<h1', description: 'H1 tag present' },
          ]),
        },
        'HTML Paragraphs': {
          learnContent: 'The <p> tag defines a paragraph. Browsers automatically add some white space (margin) before and after a paragraph.',
          tryContent: 'Which tag is used for paragraphs?',
          tryAnswer: 'p',
          starterHTML: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Paragraphs</title>\n</head>\n<body>\n  <!-- Add a paragraph here -->\n</body>\n</html>',
          starterCSS: '',
          starterJS: '',
          testCases: JSON.stringify([
            { selector: '<p', expected: '<p', description: 'P tag present' },
          ]),
        },
      }

      const lessonContent = htmlLessons[nodeData.title] || {
        learnContent: `Learn about ${node.title.toLowerCase()}. This lesson covers the fundamentals and best practices.`,
        tryContent: 'What is the correct syntax for this concept?',
        tryAnswer: 'correct',
        starterHTML: '<!DOCTYPE html>\n<html>\n<head>\n  <title>Lesson</title>\n</head>\n<body>\n  <!-- Add your content here -->\n</body>\n</html>',
        starterCSS: '',
        starterJS: '',
        testCases: JSON.stringify([
          { selector: '<html', expected: '<html', description: 'HTML tag present' },
        ]),
      }

      await prisma.lesson.upsert({
        where: { nodeId: node.id },
        update: {},
        create: {
          nodeId: node.id,
          learnContent: lessonContent.learnContent,
          tryContent: lessonContent.tryContent,
          tryAnswer: lessonContent.tryAnswer,
          starterCode: lessonContent.starterHTML, // Using HTML as starter code for web track
          testCases: lessonContent.testCases,
        },
      })
    }
  }

  // Create achievements
  const achievements = [
    {
      name: 'first-lesson',
      title: 'First Steps',
      description: 'Complete your first lesson',
      icon: '🎯',
      xpReward: 50,
    },
    {
      name: 'streak-7',
      title: 'Week Warrior',
      description: 'Maintain a 7-day learning streak',
      icon: '🔥',
      xpReward: 100,
    },
    {
      name: 'boss-project',
      title: 'Boss Slayer',
      description: 'Complete your first Boss Project',
      icon: '🏆',
      xpReward: 200,
    },
    {
      name: 'xp-1000',
      title: 'XP Master',
      description: 'Earn 1000 total XP',
      icon: '⭐',
      xpReward: 150,
    },
  ]

  for (const achievement of achievements) {
    await prisma.achievement.upsert({
      where: { name: achievement.name },
      update: {},
      create: achievement,
    })
  }

  console.log('Seed data created successfully!')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
