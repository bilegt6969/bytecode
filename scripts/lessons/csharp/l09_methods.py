from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-methods", "Метод", "Methods", "C# Methods", [
    P("Нэг үйлдлийг олон газар давтан бичвэл засварлахад төвөгтэй. **Метод** нь нэр өгсөн кодын хэсэг бөгөөд хэрэгтэй үедээ дуудаж ажиллуулна."),
    H("Метод дуудах"),
    P("Методыг ашиглахын тулд нэрийнх нь ард `()` тавина. Энэ хичээлд C#-ийн local function буюу тухайн програмын дотор зарласан метод ашиглана."),
    C(r'''ShowMessage();

void ShowMessage()
{
    Console.WriteLine("Тоглоом эхэллээ!");
}''', language="csharp"),
    P("Эхлээд `ShowMessage()` дуудлага ажиллаж, дараа нь доор зарласан методын бие гүйцэтгэгдэнэ. Методуудыг дуудаж буй зааврын дараа бичнэ."),
    H("Параметр дамжуулах"),
    P("Метод параметрээр утга авч чадна. Параметр нь метод дотор ашиглах хувьсагч шиг ажиллана."),
    C(r'''ShowPlayer("Сараа");
ShowPlayer("Болд");

void ShowPlayer(string playerName)
{
    Console.WriteLine($"Тоглогч: {playerName}");
}''', language="csharp"),
    P("Дуудлагын хаалтад өгсөн утгыг аргумент гэнэ. `playerName` параметр эхний дуудлагад `Сараа`, дараагийнхад `Болд` гэсэн утгыг авна."),
    H("Олон параметр"),
    P("Метод хэд хэдэн параметр авч болно. Параметрийн дараалал, төрөл нь дуудлагын аргументтай таарах ёстой."),
    C(r'''ShowDamage("Сэлэм", 25);

void ShowDamage(string weapon, int damage)
{
    Console.WriteLine($"{weapon}: {damage} хохирол");
}''', language="csharp"),
    H("Утга буцаах"),
    P("Метод үр дүнгээ буцаахдаа буцаах төрлөө зарлаж, `return` хэрэглэнэ. `int` буцаадаг методыг бүхэл тооны илэрхийлэлд ашиглаж болно."),
    C(r'''int result = Add(7, 5);
Console.WriteLine(result);

int Add(int first, int second)
{
    return first + second;
}''', language="csharp"),
    P("Методын үр дүнг хувьсагчид хадгалж, хэвлэж эсвэл өөр илэрхийлэлд ашиглаж болно. `return` гүйцэтгэгдмэгц тухайн метод дуусна."),
    H("Бодит утга буцаах"),
    P("Аравтын бутархай үр дүнд `double` төрөл тохирно. Бүхэл тоо хуваахдаа бутархай хэсгийг хадгалахын тулд аль нэг утгыг `double` болгоно."),
    C(r'''double average = Average(7, 2);
Console.WriteLine($"Дундаж: {average:F2}");

double Average(int total, int count)
{
    return (double)total / count;
}''', language="csharp"),
    H("Буцаах утгагүй метод"),
    P("Зөвхөн үйлдэл гүйцэтгэдэг, утга буцаах шаардлагагүй методын төрлийг `void` гэж бичнэ."),
    C(r'''PrintHealth(3);

void PrintHealth(int lives)
{
    Console.WriteLine($"Үлдсэн амь: {lives}");
}''', language="csharp"),
    H("Нөхцөлтэй утга буцаах"),
    P("Метод дотор `if` ашиглан өөр өөр үр дүн буцааж болно. Бүх боломжит замд `int` утга буцаж байгааг анхаарна."),
    C(r'''int damage = GetDamage(true);
Console.WriteLine(damage);

int GetDamage(bool isCritical)
{
    if (isCritical)
    {
        return 20;
    }
    return 10;
}''', language="csharp"),
    H("Массив параметрээр өгөх"),
    P("Метод параметрээр массив авч, элементүүдийг боловсруулж чадна. Доор оноонуудын нийлбэрийг буцааж байна."),
    C(r'''int[] scores = { 80, 90, 70 };
int total = SumScores(scores);
Console.WriteLine(total);

int SumScores(int[] values)
{
    int sum = 0;
    foreach (int value in values)
    {
        sum += value;
    }
    return sum;
}''', language="csharp"),
    H("Кодыг жижиг методод хуваах"),
    P("Тодорхой зорилготой жижиг метод нь кодыг ойлгох, дахин ашиглахад хялбар болгоно. Тоглоомын оноог шинэчилж, дараа нь дэлгэцэд харуулъя."),
    C(r'''int score = AddPoints(40, 15);
ShowScore(score);

int AddPoints(int currentScore, int points)
{
    return currentScore + points;
}

void ShowScore(int value)
{
    Console.WriteLine($"Оноо: {value}");
}''', language="csharp"),
    H("Алдаатай параметр"),
    P("Методод зарласан төрөлд тохироогүй аргумент өгвөл програм хөрвөхгүй. Алдааны мэдээлэлд методын дуудлага болон хүлээж буй төрлийг заана."),
    C(r'''ShowLevel("хоёрдугаар");

void ShowLevel(int level)
{
    Console.WriteLine(level);
}''', language="csharp", error=True),
    P("Энд метод `int` хүлээж байхад тэмдэгт мөр өгсөн тул төрлүүд таарахгүй байна. Дуудлагад `2` гэх мэт бүхэл тоо өгөх шаардлагатай."),
    H("Метод бичихэд"),
    L([
        "Методын нэрийг PascalCase хэлбэрээр, параметрийн нэрийг camelCase хэлбэрээр бичнэ.",
        "Утга буцаадаг бол буцаах төрлийг зааж, `return` ашиглана.",
        "Методуудыг програмын төгсгөлд, тэднийг дуудсан зааврын дараа бичнэ.",
    ]),
    H("Дүгнэлт"),
    L([
        "Метод нь нэртэй кодын хэсэг бөгөөд шаардлагатай үед дуудна.",
        "Параметрээр утга авч, `return`-ээр үр дүн буцааж болно.",
        "`void` метод үйлдэл гүйцэтгэнэ, харин утга буцаахгүй.",
    ]),
])
