from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-strings", "Тэмдэгт мөр", "Strings", "C# Strings", [
    P("Нэр, өгүүлбэр, тоглоомын мессежийг тэмдэгт мөрөөр хадгална. C#-д тэмдэгт мөрийн төрөл `string`, харин ганц тэмдэгтийн төрөл `char` юм."),
    H("Тэмдэгт мөр үүсгэх"),
    P("Тэмдэгт мөрийг давхар хашилтад бичнэ. `+` оператороор хэд хэдэн тэмдэгт мөрийг залгаж болно."),
    C(r'''string firstName = "Сараа";
string greeting = "Сайн уу, " + firstName + "!";
Console.WriteLine(greeting);''', language="csharp"),
    H("Тэмдэгт мөрийн урт"),
    P("`Length` нь тэмдэгт мөрийн UTF-16 код нэгжийн тоог өгнө. Энд `Сайн` гэсэн үг дөрвөн үсэгтэй тул урт нь 4."),
    C(r'''string word = "Сайн";
Console.WriteLine(word.Length);''', language="csharp"),
    N("C# тэмдэгт мөрийг UTF-16-аар хадгалдаг тул кирилл үсэг бүр нэг тэмдэгт болж тоологдоно. C++-ийн `string`-д харин кирилл үсэг 2 байт эзэлдэг тул `\"Сайн\"`-ий урт 8 болдог."),
    H("Индекстэй тэмдэгт авах"),
    P("Массивын адил тэмдэгт мөрийн индекс 0-ээс эхэлнэ. Индексээр `char` төрлийн нэг тэмдэгт уншина."),
    C(r'''string word = "Сайн";
Console.WriteLine(word[0]);
Console.WriteLine(word[3]);''', language="csharp"),
    P("Эхний тэмдэгтийн индекс 0, дөрөв дэх тэмдэгтийн индекс 3. Сүүлийн тэмдэгтийг авахдаа `word[word.Length - 1]` гэж бичиж болно."),
    H("Тэмдэгт бүрээр давтах"),
    P("Мөрийн уртад тулгуурлан `for` ашиглаж, тэмдэгт бүрийг дарааллаар нь үзэж болно."),
    C(r'''string name = "Болд";
for (int i = 0; i < name.Length; i++)
{
    Console.WriteLine(name[i]);
}''', language="csharp"),
    H("Нэг мөрөнд хэвлэх"),
    P("`Console.Write` мөр шилжүүлэхгүй. Тэмдэгт бүрийн ард зай нэмж нэг мөрөнд харуулъя."),
    C(r'''string name = "Болд";
for (int i = 0; i < name.Length; i++)
{
    Console.Write(name[i] + " ");
}
Console.WriteLine();''', language="csharp"),
    H("Тэмдэгт мөр ба char"),
    P("`char` нэг тэмдэгт хадгална, `string` тэмдэгтийн дараалал хадгална. `char` утгыг дан хашилтаар бичдэг."),
    C(r'''char initial = 'А';
string title = "Адал явдал";
Console.WriteLine(initial);
Console.WriteLine(title);''', language="csharp"),
    H("Тусгай тэмдэгт"),
    P("Тэмдэгт мөр дотор шинэ мөр оруулахад `\\n`, давхар хашилт оруулахад `\\\"` бичнэ. Эдгээрийг escape тэмдэглэгээ гэдэг."),
    C(r'''Console.WriteLine("Нэгдүгээр мөр\nХоёрдугаар мөр");
Console.WriteLine("Тоглоомын нэр: \"Оддын аялал\"");''', language="csharp"),
    H("Том, жижиг үсэг"),
    P("`ToUpper()` бүх үсгийг том, `ToLower()` жижиг болгосон **шинэ** мөр буцаана. Анхны мөр өөрчлөгдөхгүй."),
    C(r'''string city = "Дархан";
Console.WriteLine(city.ToUpper());
Console.WriteLine(city.ToLower());
Console.WriteLine(city);''', language="csharp"),
    H("Хайх: Contains ба IndexOf"),
    P("`Contains` мөр доор өөр текст байгаа эсэхийг `bool`-оор хэлнэ. `IndexOf` тэр текст хэддүгээр индексээс эхэлж байгааг өгнө, олдохгүй бол `-1` буцаана."),
    C(r'''string sentence = "Би C# сурч байна";
Console.WriteLine(sentence.Contains("C#"));
Console.WriteLine(sentence.IndexOf("сурч"));
Console.WriteLine(sentence.IndexOf("Python"));''', language="csharp"),
    H("Хэсгийг таслах: Substring"),
    P("`Substring(эхлэх, урт)` нь заасан индексээс эхлэн заасан тооны тэмдэгтийг авна. Ганц утга өгвөл тэр индексээс мөрийн төгсгөл хүртэл авна."),
    C(r'''string word = "Програмчлал";
Console.WriteLine(word.Substring(0, 7));
Console.WriteLine(word.Substring(7));''', language="csharp"),
    H("Солих ба зай арилгах"),
    P("`Replace` нэг текстийг өөрөөр сольсон шинэ мөр буцаана. `Trim` мөрийн эхэн ба төгсгөлийн хоосон зайг арилгана. Хэрэглэгчийн оруулсан текстэд ихэвчлэн хэрэгтэй."),
    C(r'''string text = "  сайн уу  ";
Console.WriteLine($"[{text.Trim()}]");
Console.WriteLine("муур муур".Replace("муур", "нохой"));''', language="csharp"),
    H("Хуваах: Split"),
    P("`Split` мөрийг заасан тэмдэгтээр нь хувааж, хэсгүүдийг массив болгоно. Нэг мөрөнд зайгаар тусгаарлан бичсэн олон утгыг уншихад хэрэглэнэ."),
    C(r'''string line = "Бат Сараа Тэмүүлэн";
string[] names = line.Split(' ');
Console.WriteLine(names.Length);
foreach (string name in names)
{
    Console.WriteLine(name);
}''', language="csharp"),
    H("Мөр харьцуулах"),
    P("Хоёр мөр ижил эсэхийг `==`-оор шалгана. Харьцуулалт том, жижиг үсгийг ялгадаг тул хэрэглэгчийн хариултыг шалгахдаа хоёуланг нь `ToLower()` болгож харьцуулдаг."),
    C(r'''string answer = "Улаанбаатар";
string guess = "улаанбаатар";
Console.WriteLine(answer == guess);
Console.WriteLine(answer.ToLower() == guess.ToLower());''', language="csharp"),
    N("Тэмдэгт мөрийг үүсгэсний дараа өөрчилдөггүй: `word[0] = 'X'` гэж бичвэл алдаа гарна. `ToUpper`, `Replace` зэрэг бүх метод шинэ мөр буцаадаг тул үр дүнг хувьсагчид оноож авна."),
    H("Дүгнэлт"),
    L([
        "`string` олон тэмдэгт хадгална; `char` нэг тэмдэгт хадгална.",
        "`Length` уртыг өгч, индексээр тэмдэгтэд хандана.",
        "`ToUpper`, `Contains`, `Substring`, `Replace`, `Split` зэрэг метод шинэ утга буцаадаг, анхны мөр өөрчлөгдөхгүй.",
    ]),
])
