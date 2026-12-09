from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-input", "Оролт ба төрөл хөрвүүлэх", "Input and Type Conversion", "C# Input", [
    P("Өмнөх жишээнүүдэд утгыг код дотроо өгсөн. Оролт авснаар програм ажиллаж байх үед хэрэглэгчээс утга асууж болно."),
    H("Текст оруулах"),
    P("`Console.ReadLine()` гарнаас нэг мөр текст уншина. Доорх жишээнд програм нэр асуугаад мэндчилнэ."),
    C(r'''Console.Write("Нэрээ бичнэ үү: ");
string name = Console.ReadLine();
Console.WriteLine($"Сайн уу, {name}!");''', language="csharp", stdin="Номин\n", output="Нэрээ бичнэ үү: Номин\nСайн уу, Номин!\n"),
    P("Оролт терминалд тухайн мөрийн хариутай хамт харагдана. `ReadLine()` утгыг `name` хувьсагчид хадгалж байна."),
    N("Хөрвүүлэгч энэ мөрөнд `warning CS8600` гэсэн **анхааруулга** гаргаж магадгүй. Оролт дууссан үед `ReadLine()` хоосон утга (`null`) буцааж болохыг сануулж байгаа юм. Анхааруулга нь алдаа биш, програм ажилласаар байна. Сүүлийн хичээлд `?? \"\"` гэж бичин үүнээс сэргийлэхийг үзнэ."),
    H("Оруулсан утга бол текст"),
    P("Хэрэглэгч `12` гэж бичсэн ч `ReadLine()` үүнийг текст болгон уншина. Тоогоор бодохын тулд төрөл хөрвүүлэх хэрэгтэй."),
    C(r'''Console.Write("Насаа бичнэ үү: ");
string ageText = Console.ReadLine();
int age = int.Parse(ageText);
Console.WriteLine($"Дараа жил {age + 1} настай болно.");''', language="csharp", stdin="15\n", output="Насаа бичнэ үү: 15\nДараа жил 16 настай болно.\n"),
    H("Бүхэл тоо хөрвүүлэх: int.Parse"),
    P("`int.Parse` текстийг бүхэл тоо болгоно. `int` хувьсагчид оноосны дараа тоон үйлдэл хийж болно."),
    C(r'''Console.Write("Хэдэн амьтай вэ? ");
int lives = int.Parse(Console.ReadLine());
Console.WriteLine($"Амь: {lives}");''', language="csharp", stdin="3\n", output="Хэдэн амьтай вэ? 3\nАмь: 3\n"),
    P("Оролт бүхэл тоо биш бол хөрвүүлэлт амжилтгүй болж, програм `FormatException` алдаатай зогсоно."),
    C(r'''int score = int.Parse("abc");
Console.WriteLine(score);''', language="csharp", error=True),
    N("Хэрэглэгчийн оруулсан утгыг шууд `Parse` хийх нь буруу бичсэн үед алдаа үүсгэж болно. Үүнийг шалгах аюулгүй аргыг доор үзнэ."),
    H("Бутархай тоо хөрвүүлэх: double.Parse"),
    P("Бутархай тоог `double.Parse` ашиглан хөрвүүлнэ. Жишээний `3.5` нь цэгээр бичигдсэн утга."),
    C(r'''Console.Write("Зайг оруулна уу: ");
double distance = double.Parse(Console.ReadLine());
Console.WriteLine($"Зай: {distance}");''', language="csharp", stdin="3.5\n", output="Зайг оруулна уу: 3.5\nЗай: 3.5\n"),
    H("Хуваахад анхаарах"),
    P("Хөрвүүлсэн утгын төрлөөс хуваалтын үр дүн хамаарна. `int`-ээр хуваахад бутархай хэсэг хадгалагдахгүй."),
    C(r'''int whole = int.Parse("7");
double decimalNumber = double.Parse("7.0");
Console.WriteLine(whole / 2);
Console.WriteLine(decimalNumber / 2);''', language="csharp"),
    P("Эхний үр дүн `3`, дараагийнх `3.5` байна."),
    H("Хөрвүүлэлт амжилттай эсэхийг шалгах"),
    P("`int.TryParse` буруу текст орж ирэхэд алдаа шидэхгүй. Хөрвүүлж чадвал `true`, чадахгүй бол `false` буцаана."),
    C(r'''string input = "42";
bool success = int.TryParse(input, out int number);
Console.WriteLine(success);
Console.WriteLine(number);''', language="csharp"),
    P("`out int number` нь хөрвүүлсэн тоог `number` хувьсагчид хадгална. Амжилттай хөрвүүлсэн тул энд `true`, `42` хэвлэнэ."),
    H("Буруу утгыг шалгах"),
    P("Буруу текст өгсөн ч `TryParse` програмыг зогсоохгүй. Үр дүнг шалгаж, хэрэглэгчид ойлгомжтой хариу үзүүлнэ."),
    C(r'''string input = "арван";
bool success = int.TryParse(input, out int number);
Console.WriteLine(success);
Console.WriteLine(number);''', language="csharp"),
    P("Хөрвүүлэлт амжилтгүй болсон тул `false`, `0` гарна. Энд `0` нь оруулсан утга биш, хөрвүүлэлт амжилтгүй үед `out` хувьсагчид оноосон анхны утга юм."),
    H("Оролтыг шалгаад ашиглах"),
    P("`TryParse`-ийн буцаасан `bool` утгаар оруулсан текст тоо мөн эсэхийг ялгаж болно."),
    C(r'''Console.Write("Оноогоо оруулна уу: ");
string input = Console.ReadLine();
bool success = int.TryParse(input, out int score);
Console.WriteLine($"Тоогоор уншсан: {success}");
Console.WriteLine($"Утга: {score}");''', language="csharp", stdin="90\n", output="Оноогоо оруулна уу: 90\nТоогоор уншсан: True\nУтга: 90\n"),
    H("Хэд хэдэн утга унших"),
    P("`ReadLine()`-ийг дахин дуудаж дараагийн мөрийг уншина. Оролт бүр өөрийн мөрөнд байна."),
    C(r'''Console.Write("Эхний тоо: ");
int first = int.Parse(Console.ReadLine());
Console.Write("Хоёр дахь тоо: ");
int second = int.Parse(Console.ReadLine());
Console.WriteLine($"Нийлбэр: {first + second}");''', language="csharp", stdin="12\n8\n", output="Эхний тоо: 12\nХоёр дахь тоо: 8\nНийлбэр: 20\n"),
    P("`first` эхний мөрийг, `second` дараагийн мөрийг хадгална. Хоёуланг нь хөрвүүлсний дараа нийлбэрийг бодож байна."),
    H("Дүгнэлт"),
    L([
        "`Console.ReadLine()` нэг мөрийг текст болгон уншина.",
        "`int.Parse` болон `double.Parse` текстийг тоо болгоно; буруу утга алдаа үүсгэнэ.",
        "`int.TryParse` хөрвүүлэлт амжилттай эсэхийг `bool` утгаар мэдээлнэ.",
    ]),
])
