from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-collections", "List ба Dictionary", "Lists and Dictionaries", "C# Collections", [
    P("Олон утгыг тус тусад нь хувьсагч болгон хадгалах нь төвөгтэй. `List` нь утгуудыг дарааллаар хадгалж, `Dictionary` нь түлхүүрээр нь хайх боломж олгоно."),
    H("List үүсгэх"),
    P("`List<T>` дотор ижил төрлийн олон утга хадгална. `T`-ийн оронд төрлөө бичнэ. Эхний утгуудыг `{ }` хаалтад жагсааж болно."),
    C(r'''List<int> scores = new() { 80, 95, 72 };
Console.WriteLine(scores.Count);''', language="csharp"),
    P("`Count` нь жагсаалтад байгаа утгын тоог өгнө. Энэ жишээнд `3` хэвлэгдэнэ."),
    H("Утга нэмэх"),
    P("`Add` жагсаалтын төгсгөлд нэг утга нэмнэ."),
    C(r'''List<string> items = new();
items.Add("Сэлэм");
items.Add("Бамбай");
Console.WriteLine(items.Count);
Console.WriteLine(items[1]);''', language="csharp"),
    P("Индекс тэгээс эхэлдэг тул `items[1]` нь хоёр дахь утга буюу `Бамбай`-г заана."),
    H("Индексээр унших"),
    P("Жагсаалтын элементийг индексээр авна. Индекс нь `0`-ээс `Count - 1` хүртэл байна."),
    C(r'''List<int> levels = new() { 1, 3, 5 };
Console.WriteLine(levels[0]);
Console.WriteLine(levels[2]);''', language="csharp"),
    N("Хоосон жагсаалт эсвэл байхгүй индексийг уншихад алдаа гарна. Уншихын өмнө индекс боломжтой эсэхийг шалгаарай."),
    H("Утга солих, устгах"),
    P("Индексэд утга оноож өөрчилнө. `Remove` заасан утгын эхний таарсныг устгадаг."),
    C(r'''List<string> tools = new() { "Нум", "Бамбай", "Нум" };
tools[1] = "Эмийн сав";
tools.Remove("Нум");
Console.WriteLine(tools[0]);
Console.WriteLine(tools[1]);''', language="csharp"),
    P("`Remove` эхний `Нум`-ыг устгасан тул үлдсэн жагсаалтад `Эмийн сав`, `Нум` байна."),
    H("Бүх элементийг давтах"),
    P("`foreach` нь жагсаалтын элемент бүрийг дарааллаар авч, давталтын биеийг ажиллуулна."),
    C(r'''List<string> quests = new() { "Агуйг судлах", "Эрдэнэс олох", "Буцах" };
foreach (string quest in quests)
{
    Console.WriteLine(quest);
}''', language="csharp"),
    H("Нийлбэр ба дундаж"),
    P("Элемент бүрээр давтаж нийлбэрийг бодно. Бүхэл тоо хуваахад бутархай хэсэг арилдаг тул дунджийг `3.0`-д хувааж бодоорой."),
    C(r'''List<int> points = new() { 10, 15, 20 };
int total = 0;
foreach (int point in points)
{
    total += point;
}
double average = total / 3.0;
Console.WriteLine($"Нийлбэр: {total}");
Console.WriteLine($"Дундаж: {average:F2}");''', language="csharp"),
    H("Dictionary үүсгэх"),
    P("`Dictionary<TKey, TValue>` нь түлхүүр ба утгын хос хадгална. Түлхүүрээр утгыг нь шууд олж болно."),
    C(r'''Dictionary<string, int> inventory = new();
inventory["Эмийн сав"] = 3;
inventory["Сум"] = 12;
Console.WriteLine(inventory["Сум"]);''', language="csharp"),
    P("Энд `string` түлхүүр, `int` утга болж байна. Түлхүүр нь тухайн толь дотор давтагдашгүй байна."),
    H("Түлхүүрээр утга авах"),
    P("Түлхүүрийг дөрвөлжин хаалтад бичиж утгыг уншина. Түлхүүр байхгүй бол алдаа гардаг."),
    C(r'''Dictionary<string, int> prices = new();
prices["Талх"] = 2500;
prices["Сүү"] = 4200;
int breadPrice = prices["Талх"];
Console.WriteLine($"Талхны үнэ: {breadPrice}₮");''', language="csharp"),
    H("Түлхүүр байгаа эсэхийг шалгах"),
    P("`ContainsKey` нь түлхүүр байвал `true`, байхгүй бол `false` өгнө. Уншихаасаа өмнө шалгаж болно."),
    C(r'''Dictionary<string, int> health = new();
health["Баатар"] = 100;
string name = "Найз";
if (health.ContainsKey(name))
{
    Console.WriteLine(health[name]);
}
else
{
    Console.WriteLine("Ийм нэр бүртгээгүй байна.");
}''', language="csharp"),
    H("Утга шинэчлэх"),
    P("Байгаа түлхүүрт дахин утга оноовол хуучин утга шинэчлэгдэнэ. `Count` нь түлхүүр-утгын хосын тоог харуулна."),
    C(r'''Dictionary<string, int> lives = new();
lives["Номин"] = 3;
lives["Номин"] = 2;
lives["Тэмүүжин"] = 4;
Console.WriteLine(lives["Номин"]);
Console.WriteLine(lives.Count);''', language="csharp"),
    H("List ба Dictionary-г хамт хэрэглэх"),
    P("`List`-ээр тоглогчдын дарааллыг, `Dictionary`-ээр тоглогч бүрийн оноог хадгалж болно."),
    C(r'''List<string> players = new() { "Номин", "Тэмүүжин" };
Dictionary<string, int> scores = new();
scores["Номин"] = 120;
scores["Тэмүүжин"] = 95;

foreach (string player in players)
{
    Console.WriteLine($"{player}: {scores[player]} оноо");
}''', language="csharp"),
    H("Дүгнэлт"),
    L([
        "`List<T>` элементүүдийг дарааллаар хадгалж, индексээр уншина.",
        "`Add`, `Remove`, `Count` ашиглан жагсаалтыг өөрчилж, хэмжээг нь авна.",
        "`Dictionary<TKey, TValue>` утгыг давтагдашгүй түлхүүрээр хайна.",
    ]),
])
