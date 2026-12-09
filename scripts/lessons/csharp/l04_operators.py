from mk import H, P, N, L, C, lesson

LESSON = lesson("csharp-operators", "Оператор", "Operators", "C# Operators", [
    P("Оператор гэдэг нь утгууд дээр үйлдэл хийдэг тэмдэг юм. Өмнө нь `+` ашиглан тоог нэмсэн; энэ хичээлд бусад оператортой танилцъя."),
    H("Арифметикийн оператор"),
    P("`+`, `-`, `*`, `/` нь нэмэх, хасах, үржүүлэх, хуваах үйлдэл хийнэ."),
    C(r'''Console.WriteLine(8 + 3);
Console.WriteLine(8 - 3);
Console.WriteLine(8 * 3);
Console.WriteLine(8 / 3);''', language="csharp"),
    P("Бүх утга `int` тул хуваалтын үр дүн `2` байна. Бутархай үр дүн гаргах бол `double` ашиглаарай."),
    H("Бүхэл ба бутархай хуваалт"),
    C(r'''Console.WriteLine(7 / 2);
Console.WriteLine(7.0 / 2);''', language="csharp"),
    P("Эхний мөр `3`, хоёр дахь мөр `3.5` гарна. Бүхэл тоон хуваалт бутархай хэсгийг хаядаг."),
    H("Үлдэгдэл: %"),
    P("`%` нь хуваасны дараах үлдэгдлийг олно. Тэгш, сондгой эсэхийг шалгахад хэрэгтэй."),
    C(r'''Console.WriteLine(10 % 3);
Console.WriteLine(12 % 2);''', language="csharp"),
    P("`10`-ыг `3`-т хуваахад `1` үлдэнэ. Хоёр дахь илэрхийллийн үлдэгдэл `0`."),
    H("Үйлдлийн дараалал"),
    P("Үржих, хуваах үйлдэл нэмэх, хасахаас түрүүлж бодогдоно. Хаалтаар бодох дарааллыг тодорхой зааж болно."),
    C(r'''Console.WriteLine(2 + 3 * 4);
Console.WriteLine((2 + 3) * 4);''', language="csharp"),
    P("Эхний үр дүн `14`, дараагийнх `20`. Хаалт доторхыг түрүүлж бодно."),
    H("Утга нэмэх, хасах"),
    P("Хувьсагчийн одоогийн утгад тоо нэмэхдээ `+=`, хасахдаа `-=` хэрэглэж болно."),
    C(r'''int score = 10;
score += 5;
Console.WriteLine(score);
score -= 3;
Console.WriteLine(score);''', language="csharp"),
    P("`score += 5` нь `score = score + 5` гэсэнтэй ижил. Эхлээд `15`, дараа нь `12` гарна."),
    H("Үржүүлэх, хуваах оноолт"),
    P("`*=`, `/=` нь одоогийн утгыг үржүүлж эсвэл хуваагаад хувьсагчид буцаан хадгална."),
    C(r'''int coins = 4;
coins *= 3;
Console.WriteLine(coins);
coins /= 2;
Console.WriteLine(coins);''', language="csharp"),
    P("Эхлээд `12`, дараа нь `6` хэвлэнэ."),
    H("Нэмэх нэг: ++"),
    P("`++` хувьсагчийн утгыг нэгээр нэмнэ. `--` нэгээр хасна."),
    C(r'''int level = 2;
level++;
Console.WriteLine(level);
level--;
Console.WriteLine(level);''', language="csharp"),
    H("Харьцуулах оператор"),
    P("`==`, `!=`, `<`, `>`, `<=`, `>=` нь хоёр утгыг харьцуулж `bool` буюу `true` эсвэл `false` гаргана."),
    C(r'''int score = 75;
Console.WriteLine(score == 75);
Console.WriteLine(score != 100);
Console.WriteLine(score >= 60);
Console.WriteLine(score < 50);''', language="csharp"),
    P("Энд эхний гурван харьцуулалт `true`, сүүлийнх `false`."),
    N("Нэг `=` тэмдэг утга оноодог, харин хоёр `==` тэмдэг утгуудыг харьцуулдаг."),
    H("Логик оператор: AND"),
    P("`&&` нь хоёр нөхцөл хоёулаа `true` үед л `true` гаргана."),
    C(r'''int age = 16;
bool hasTicket = true;
Console.WriteLine(age >= 13 && hasTicket);''', language="csharp"),
    H("Логик оператор: OR"),
    P("`||` нь хоёр нөхцөлийн аль нэг нь `true` байхад `true` гаргана."),
    C(r'''bool hasKey = false;
bool hasPass = true;
Console.WriteLine(hasKey || hasPass);''', language="csharp"),
    H("Логик оператор: NOT"),
    P("`!` нь `bool` утгыг эсрэгээр нь болгоно: `true`-г `false`, `false`-г `true` болгоно."),
    C(r'''bool isPaused = false;
Console.WriteLine(!isPaused);''', language="csharp"),
    H("Илэрхийлэл нэгтгэх"),
    P("Харьцуулалт, логик операторыг хамтад нь бичиж илүү нарийн илэрхийлэл үүсгэнэ. Илэрхийллийн үр дүн `bool` хэвээр."),
    C(r'''int score = 88;
int lives = 2;
bool canContinue = score >= 50 && lives > 0;
Console.WriteLine(canContinue);''', language="csharp"),
    H("Дүгнэлт"),
    L([
        "`+`, `-`, `*`, `/`, `%` нь тоон үйлдэл хийнэ; `int` хуваалт бутархай хэсгийг хаяна.",
        "`+=`, `-=`, `*=`, `/=`, `++`, `--` нь хувьсагчийн утгыг өөрчилнө.",
        "Харьцуулах операторууд болон `&&`, `||`, `!` нь `bool` үр дүн гаргана.",
    ]),
])
