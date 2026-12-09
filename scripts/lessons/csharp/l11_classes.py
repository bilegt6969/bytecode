from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-classes", "Класс ба объект", "Classes and Objects", "C# Classes", [
    P("Класс нь өөрийн өгөгдөл, үйлдэлтэй шинэ төрлийг тодорхойлно. Тэр төрлөөр үүсгэсэн бодит утгыг **объект** гэнэ. Unity-д тоглоомын дүр, оноо, товчлуур зэрэг олон зүйл класстай байдаг."),
    H("Класс ба объект"),
    P("`class` түлхүүр үгээр класс зарлана. `new` ашиглан объектыг үүсгэнэ. C#-ийн дээд түвшний зааврууд классын тодорхойлолтоос өмнө байна."),
    C(r'''Character hero = new Character();
hero.Name = "Саруул";
Console.WriteLine(hero.Name);

class Character
{
    public string Name = "";
}''', language="csharp"),
    P("`hero` бол `Character` төрлийн объект. `Name` нь тухайн объектын өгөгдлийг хадгална."),
    H("Олон объект үүсгэх"),
    P("Нэг классын загвараар олон тусдаа объект үүсгэж болно. Тус бүр өөрийн утгатай байна."),
    C(r'''Character first = new Character();
Character second = new Character();
first.Name = "Номин";
second.Name = "Тэмүүжин";
Console.WriteLine(first.Name);
Console.WriteLine(second.Name);

class Character
{
    public string Name = "";
}''', language="csharp"),
    H("Объект үүсгэх үед утга өгөх"),
    P("**Байгуулагч** (constructor) нь объект үүсэхэд ажилладаг тусгай метод. Нэр нь классын нэртэй ижил бөгөөд буцаах төрөл бичдэггүй."),
    C(r'''Character hero = new Character("Ану");
Console.WriteLine(hero.Name);

class Character
{
    public string Name;

    public Character(string name)
    {
        Name = name;
    }
}''', language="csharp"),
    H("Хэд хэдэн утгыг байгуулагчид дамжуулах"),
    P("Байгуулагч параметр авч, объектын анхны төлөвийг бэлдэж болно."),
    C(r'''Weapon sword = new Weapon("Илд", 25);
Console.WriteLine($"{sword.Name}: {sword.Damage} хохирол");

class Weapon
{
    public string Name;
    public int Damage;

    public Weapon(string name, int damage)
    {
        Name = name;
        Damage = damage;
    }
}''', language="csharp"),
    H("Объектын метод"),
    P("Классын доторх метод тухайн объекттой холбоотой үйлдлийг хийж чадна. Объектын методыг цэгийн тэмдэглэгээгээр дуудна."),
    C(r'''Character hero = new Character("Саруул");
hero.SayHello();

class Character
{
    public string Name;

    public Character(string name)
    {
        Name = name;
    }

    public void SayHello()
    {
        Console.WriteLine($"Сайн уу, би {Name}.");
    }
}''', language="csharp"),
    H("Объектын утгыг өөрчлөх"),
    P("Метод параметр авч, объектын өгөгдлийг өөрчилж болно."),
    C(r'''Character hero = new Character("Номин", 100);
hero.TakeDamage(30);
Console.WriteLine(hero.Health);

class Character
{
    public string Name;
    public int Health;

    public Character(string name, int health)
    {
        Name = name;
        Health = health;
    }

    public void TakeDamage(int damage)
    {
        Health -= damage;
    }
}''', language="csharp"),
    P("`TakeDamage` дуудагдахад тухайн объектын `Health` багасна. Өөр дүрийн эрүүл мэнд өөрчлөгдөхгүй."),
    H("Талбар ба шинж чанар"),
    P("**Талбар** нь классын өгөгдлийг хадгална. **Шинж чанар** нь өгөгдлийг унших, өөрчлөх эрхийг удирдах боломж өгнө."),
    C(r'''Player player = new Player("Тэмүүжин", 80);
Console.WriteLine($"{player.Name}: {player.Health}");

class Player
{
    public string Name { get; set; }
    public int Health { get; private set; }

    public Player(string name, int health)
    {
        Name = name;
        Health = health;
    }
}''', language="csharp"),
    P("`get` утгыг уншуулна. `set` гаднаас утга өөрчлөх боломж олгоно. `private set` нь зөвхөн классын дотор утгыг өөрчлөхийг зөвшөөрнө."),
    H("Шинж чанарыг хамгаалах"),
    P("Тоглогчийн эрүүл мэндийг гаднаас шууд өөрчлөхгүй байж болно. Өөрчлөлтийг методоор дамжуулснаар дүрэм хэрэгжүүлнэ."),
    C(r'''Player player = new Player("Ану", 50);
player.Heal(20);
Console.WriteLine(player.Health);

class Player
{
    public string Name { get; }
    public int Health { get; private set; }

    public Player(string name, int health)
    {
        Name = name;
        Health = health;
    }

    public void Heal(int amount)
    {
        Health += amount;
    }
}''', language="csharp"),
    H("Олон объекттой ажиллах"),
    P("Объектуудыг `List` дотор хадгалж, `foreach`-ээр нэг нэгээр нь боловсруулж болно."),
    C(r'''List<Enemy> enemies = new()
{
    new Enemy("Сарьсан багваахай", 15),
    new Enemy("Агуйн мангас", 40)
};

foreach (Enemy enemy in enemies)
{
    enemy.ShowInfo();
}

class Enemy
{
    public string Name { get; }
    public int Health { get; }

    public Enemy(string name, int health)
    {
        Name = name;
        Health = health;
    }

    public void ShowInfo()
    {
        Console.WriteLine($"{Name}: {Health} эрүүл мэнд");
    }
}''', language="csharp"),
    H("Класс дахь метод утга буцаах"),
    P("Классын метод өмнөх хичээлийн методтой адил утга буцааж чадна."),
    C(r'''Rectangle room = new Rectangle(8, 5);
Console.WriteLine($"Талбай: {room.GetArea()}");

class Rectangle
{
    public int Width { get; }
    public int Height { get; }

    public Rectangle(int width, int height)
    {
        Width = width;
        Height = height;
    }

    public int GetArea()
    {
        return Width * Height;
    }
}''', language="csharp"),
    N("Класс тодорхойлсон кодын блок бүрд бүх дээд түвшний зааврыг классын өмнө байрлуулна. Классын тодорхойлолтын дараа дахин дээд түвшний заавар бичиж болохгүй."),
    H("Дүгнэлт"),
    L([
        "`class` нь өгөгдөл, үйлдлийг нэг төрөлд нэгтгэнэ; `new` объектыг үүсгэнэ.",
        "Байгуулагч объектын эхний утгыг тохируулна.",
        "Шинж чанар өгөгдлийг унших, өөрчлөх эрхийг удирдаж, метод объектын үйлдлийг гүйцэтгэнэ.",
    ]),
])
