from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-project", "Алдаа барих ба жижиг төсөл", "Exceptions and a Mini Project", "C# Mini Project", [
    P("Хэрэглэгч буруу утга оруулах, эсвэл програмын явцад тооцоолж болохгүй нөхцөл үүсэхэд C# **алдаа** (exception) гаргана. Алдааг барьж, ойлгомжтой тайлбар өгч болно."),
    H("Алдаа хэрхэн үүсэх вэ"),
    P("`int.Parse` текстийг бүхэл тоо болгоно. Текст тоо биш бол `FormatException` үүсэж, барихгүй орхивол програм зогсоно."),
    C(r'''int.Parse("abc");''', language="csharp", error=True),
    P("Алдааны мэдээлэлд `FormatException` гэж гарна. Алдаа гарах боломжтой мөрийг `try` хэсэгт байрлуулж, тохирох `catch` хэсэгт хариу арга хэмжээ авна."),
    H("Алдааг try ба catch-аар барих"),
    P("`try` дотор алдаа гарвал програм шууд зогсохын оронд тохирох `catch` хэсгийг ажиллуулна."),
    C(r'''try
{
    int number = int.Parse("abc");
    Console.WriteLine(number);
}
catch (FormatException)
{
    Console.WriteLine("Бүхэл тоо оруулна уу.");
}''', language="csharp"),
    P("`FormatException` нь текст тоон хэлбэргүй үед үүсдэг. Алдааны төрлийг зааснаар зөвхөн энэ нөхцөлийг барина."),
    H("Зөв өгөгдөлд try хэсэг ажиллах нь"),
    P("Алдаа гараагүй үед `catch` алгасагдаж, `try` хэсгийн дараагийн заавар ажиллана."),
    C(r'''try
{
    int age = int.Parse("16");
    Console.WriteLine($"Нас: {age}");
}
catch (FormatException)
{
    Console.WriteLine("Насыг тоогоор бичнэ үү.");
}''', language="csharp"),
    H("Текстийг бүхэл тоо болгох"),
    P("Утгыг уншиж авсны дараа `int.Parse`-д өгнө. Буруу оролт гарах боломжтой тул хөрвүүлэлтийг `try` дотор хийнэ."),
    C(r'''Console.Write("Насаа оруулна уу: ");
string input = Console.ReadLine() ?? "";
try
{
    int age = int.Parse(input);
    Console.WriteLine($"Таны нас: {age}");
}
catch (FormatException)
{
    Console.WriteLine("Насыг бүхэл тоогоор оруулна уу.");
}''', language="csharp", stdin="15\n", output="Насаа оруулна уу: 15\nТаны нас: 15"),
    P("Терминал дээр хэрэглэгчийн бичсэн `15` мөн харагдана. `Console.ReadLine` мөр уншиж, `int.Parse` түүнийг бүхэл тоо болгоно."),
    H("Буруу оролтыг тайлбарлах"),
    P("Энэ удаа тоо биш үг оруулъя. Алдаа баригдаж, програм заасан тайлбарыг хэвлэнэ."),
    C(r'''Console.Write("Насаа оруулна уу: ");
string input = Console.ReadLine() ?? "";
try
{
    int age = int.Parse(input);
    Console.WriteLine($"Таны нас: {age}");
}
catch (FormatException)
{
    Console.WriteLine("Насыг бүхэл тоогоор оруулна уу.");
}''', language="csharp", stdin="арван\n", output="Насаа оруулна уу: арван\nНасыг бүхэл тоогоор оруулна уу."),
    N("`try` хэсэгт зөвхөн алдаа гарч болох зааврыг оруул. Бүх төрлийн алдааг нэг дор барихын оронд тодорхой алдаанд тохирсон `catch` бичих нь асуудлыг олоход хялбар."),
    H("Жижиг төсөл: дүнгийн бүртгэл"),
    P("Одоо сурагчийн нэр болон гурван дүнг уншаад дунджийг нь бодъё. Дүнг буруу бичвэл `FormatException`-ийг барьж, тайлбар харуулна."),
    H("Оролт унших"),
    P("Нэрийг `string` хувьсагчид, дүнгүүдийг `List<int>` дотор хадгална. Давталтаар гурван дүнг дараалан асууна."),
    C(r'''List<int> scores = new();
Console.Write("Сурагчийн нэр: ");
string name = Console.ReadLine() ?? "";

try
{
    for (int i = 1; i <= 3; i++)
    {
        Console.Write($"{i}-р дүн: ");
        int score = int.Parse(Console.ReadLine() ?? "");
        scores.Add(score);
    }
}
catch (FormatException)
{
    Console.WriteLine("Дүнг бүхэл тоогоор оруулна уу.");
}''', language="csharp", stdin="Номин\n85\n90\n95\n", output="Сурагчийн нэр: Номин\n1-р дүн: 85\n2-р дүн: 90\n3-р дүн: 95"),
    P("Оролтыг гурван удаа уншиж, жагсаалтад нэмнэ. Дараагийн алхамд жагсаалтын утгуудыг ашиглан дундаж бодно."),
    H("Дундаж бодох"),
    P("Дундаж гаргахдаа нийлбэрийг элементийн тоонд хуваана. `3.0` гэж хувааснаар бутархай хэсэг хадгалагдана."),
    C(r'''List<int> scores = new() { 85, 90, 95 };
int total = 0;
foreach (int score in scores)
{
    total += score;
}
double average = total / 3.0;
Console.WriteLine($"Дундаж: {average:F2}");''', language="csharp"),
    H("Үнэлгээ гаргах"),
    P("`if` ба `else if` ашиглан дунджаас хамааруулж тайлбар сонгож болно."),
    C(r'''double average = 90.0;
if (average >= 90)
{
    Console.WriteLine("Маш сайн");
}
else if (average >= 80)
{
    Console.WriteLine("Сайн");
}
else
{
    Console.WriteLine("Дахин давтаарай");
}''', language="csharp"),
    H("Бүрэн дүнгийн програм"),
    P("Доорх програм өмнөх алхмуудыг нэгтгэнэ: нэр, гурван дүн уншиж, дунджийг таслалаас хойш хоёр оронтойгоор хэвлээд үнэлгээ өгнө. Тоон бус дүн оруулбал алдааг барина."),
    C(r'''List<int> scores = new();
Console.Write("Сурагчийн нэр: ");
string name = Console.ReadLine() ?? "";

try
{
    for (int i = 1; i <= 3; i++)
    {
        Console.Write($"{i}-р дүн: ");
        int score = int.Parse(Console.ReadLine() ?? "");
        scores.Add(score);
    }

    int total = 0;
    foreach (int score in scores)
    {
        total += score;
    }

    double average = total / 3.0;
    Console.WriteLine($"{name} сурагчийн дундаж: {average:F2}");
    if (average >= 90)
    {
        Console.WriteLine("Маш сайн");
    }
    else if (average >= 80)
    {
        Console.WriteLine("Сайн");
    }
    else
    {
        Console.WriteLine("Дахин давтаарай");
    }
}
catch (FormatException)
{
    Console.WriteLine("Дүнг бүхэл тоогоор оруулна уу.");
}''', language="csharp", stdin="Номин\n85\n90\n95\n", output="Сурагчийн нэр: Номин\n1-р дүн: 85\n2-р дүн: 90\n3-р дүн: 95\nНомин сурагчийн дундаж: 90.00\nМаш сайн"),
    H("Дүгнэлт"),
    L([
        "`try` хэсэг алдаа гарч болох кодыг ажиллуулж, `catch` тодорхой алдааг барина.",
        "`int.Parse` тоо биш текстэд `FormatException` гаргана.",
        "Жагсаалт, давталт, тооцоолол болон оролтыг нэгтгэж дүнгийн програм бүтээж болно.",
    ]),
])
