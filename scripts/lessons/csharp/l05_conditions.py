from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-conditions", "Нөхцөл", "Conditions", "C# Conditions", [
    P("Програм заримдаа нөхцөлөөс хамааран өөр үйлдэл хийх хэрэгтэй. `if` нь нөхцөл `true` үед код ажиллуулна."),
    H("if нөхцөл"),
    P("Нөхцөлийг дугуй хаалтад, ажиллуулах зааврыг долгионт хаалтад бичнэ."),
    C(r'''int score = 85;
if (score >= 60)
{
    Console.WriteLine("Тэнцлээ!");
}''', language="csharp"),
    P("`score >= 60` үнэн тул мессеж хэвлэгдэнэ."),
    H("Нөхцөл худал үед: else"),
    P("`else` хэсэг нь `if` нөхцөл худал үед ажиллана."),
    C(r'''int score = 42;
if (score >= 60)
{
    Console.WriteLine("Тэнцлээ.");
}
else
{
    Console.WriteLine("Дахин оролдоорой.");
}''', language="csharp"),
    P("Энэ удаа оноо 60-аас бага тул `else` доторх мессеж гарна."),
    H("Олон хувилбар: else if"),
    P("Нэгээс олон нөхцөл шалгахдаа `else if` нэмж болно. Нөхцөлүүд дээрээсээ доош шалгагдана."),
    C(r'''int score = 78;
if (score >= 90)
{
    Console.WriteLine("A үнэлгээ");
}
else if (score >= 70)
{
    Console.WriteLine("B үнэлгээ");
}
else
{
    Console.WriteLine("Дахин давтаарай");
}''', language="csharp"),
    P("Эхний нөхцөл худал боловч хоёр дахь нь үнэн тул `B үнэлгээ` хэвлэнэ. Нэг салаа ажилласны дараа бусдыг шалгахгүй."),
    H("Хэд хэдэн нөхцөл шалгах"),
    P("Нөхцөлд харьцуулах болон логик оператор ашиглаж болно. `&&`-ийн хоёр тал хоёулаа үнэн байх ёстой."),
    C(r'''int age = 15;
bool hasPermission = true;
if (age >= 13 && hasPermission)
{
    Console.WriteLine("Тоглоом эхэллээ.");
}
else
{
    Console.WriteLine("Одоогоор тоглох боломжгүй.");
}''', language="csharp"),
    H("if дотор if"),
    P("Нэг нөхцөл биелсний дараа өөр нөхцөл шалгах шаардлага гарч болно. Ийм үед `if`-ийг өөр `if` дотор бичнэ."),
    C(r'''bool hasKey = true;
bool doorIsOpen = false;
if (hasKey)
{
    if (!doorIsOpen)
    {
        Console.WriteLine("Хаалгыг онгойлголоо.");
    }
}''', language="csharp"),
    P("Гаднах нөхцөл үнэн тул доторх шалгалтыг хийнэ. Хаалга нээлттэй биш учир мессеж хэвлэгдэнэ."),
    H("Олон сонголт: switch"),
    P("Нэг хувьсагчийн утгыг хэд хэдэн тодорхой утгатай харьцуулахад `switch` тохиромжтой."),
    C(r'''int menuChoice = 2;
switch (menuChoice)
{
    case 1:
        Console.WriteLine("Шинэ тоглоом");
        break;
    case 2:
        Console.WriteLine("Үргэлжлүүлэх");
        break;
    case 3:
        Console.WriteLine("Тохиргоо");
        break;
    default:
        Console.WriteLine("Сонголт олдсонгүй");
        break;
}''', language="csharp"),
    P("Утга `2` тул хоёр дахь `case` ажиллана. `break` нь `switch`-ээс гарна, `default` нь тохирох `case` байхгүй үед ажиллана."),
    H("Текстээр сонгох"),
    P("`switch`-ийн утга заавал тоо байх албагүй. Текстийн утгыг ч сонголтуудтай харьцуулж болно."),
    C(r'''string direction = "зүүн";
switch (direction)
{
    case "зүүн":
        Console.WriteLine("Зүүн тийш явлаа.");
        break;
    case "баруун":
        Console.WriteLine("Баруун тийш явлаа.");
        break;
    default:
        Console.WriteLine("Чиглэл тодорхойгүй.");
        break;
}''', language="csharp"),
    H("Нөхцөлт илэрхийлэл: ? :"),
    P("Хоёр утгын нэгийг нөхцөлөөр сонгохдоо `? :` оператор ашиглаж болно. Эхлээд нөхцөл, дараа нь `?`, үнэн ба худал үед сонгох утгыг бичнэ."),
    C(r'''int score = 72;
string result = score >= 60 ? "Тэнцсэн" : "Тэнцээгүй";
Console.WriteLine(result);''', language="csharp"),
    P("Нөхцөл үнэн тул `result` хувьсагчид `Тэнцсэн` утга онооно. Энэ илэрхийлэл богино сонголтод тохиромжтой."),
    H("Тэнцүү эсэхийг ялгах"),
    P("Нөхцөл бичихдээ `==` нь утга харьцуулдаг, `=` нь хувьсагчид утга оноодгийг анхаараарай."),
    C(r'''int lives = 0;
if (lives == 0)
{
    Console.WriteLine("Тоглоом дууслаа.");
}''', language="csharp"),
    N("`if (lives = 0)` гэж бичиж болохгүй. Нөхцөлд харьцуулалт хийхдээ `==` хэрэглэнэ."),
    H("Нөхцөл үнэн эсэхийг тооцоолох"),
    P("Нөхцөлийг хувьсагчид хадгалсан `bool` утгаар шалгаж болно."),
    C(r'''bool hasKey = true;
if (hasKey)
{
    Console.WriteLine("Хаалга нээгдэнэ.");
}
else
{
    Console.WriteLine("Түлхүүр хэрэгтэй.");
}''', language="csharp"),
    P("`hasKey` үнэн тул эхний хэсэг ажиллана. `if (hasKey == true)` гэж бичих шаардлагагүй."),
    H("Дүгнэлт"),
    L([
        "`if`, `else if`, `else` нь нөхцөлөөс хамааран кодын салааг сонгоно.",
        "`switch` нэг утгыг олон сонголттой харьцуулж, тохирох хэсгийг ажиллуулна.",
        "`? :` нөхцөлөөс хамааран хоёр утгын нэгийг сонгоход хэрэглэнэ.",
    ]),
])
