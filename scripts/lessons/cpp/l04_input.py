from mk import H, P, N, L, C, lesson

LESSON = lesson("cpp-input", "C++ Оролт", "Input", "C++ Input", [
    P("Програм хэрэглэгчээс утга авахдаа `cin` ашиглана. `cin >>`-ийн дараа хувьсагчийн нэрийг бичиж, утгыг түүнд хадгална."),
    H("Нэг утга унших"),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int age;
    cin >> age;
    cout << "Нас: " << age << endl;
    return 0;
}''', language="cpp", stdin="15\n", output="15\nНас: 15\n"),
    P("Гараас `15` гэж оруулахад програм `age` хувьсагчид хадгалаад хэвлэнэ. `cin` өөрөө дэлгэцэнд юу ч хэвлэхгүй."),
    H("Олон утга унших"),
    P("Нэг `cin`-д хэд хэдэн хувьсагчийг `>>`-ээр залгаж уншиж болно."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int width, height;
    cin >> width >> height;
    cout << width << " x " << height << endl;
    return 0;
}''', language="cpp", stdin="8 5\n", output="8 5\n8 x 5\n"),
    P("Эхлээд `width`, дараа нь `height` утгаа авна. Утгууд нэг мөрөнд эсвэл тус тусын мөрөнд байсан ч `cin` уншиж чадна."),
    H("Хоёр тооны нийлбэр"),
    P("Олимпиадын бодлогод оролтод өгсөн тоонуудыг уншаад хариуг тооцох нь элбэг."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}''', language="cpp", stdin="18 24\n", output="18 24\n42\n"),
    P("Програм `18`, `24` гэсэн хоёр утгыг уншаад нийлбэр болох `42`-ыг хэвлэнэ."),
    H("Бутархай тоо унших"),
    P("Бутархай тоо уншихдаа `double` хувьсагч хэрэглэнэ."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    double price;
    cin >> price;
    cout << price << endl;
    return 0;
}''', language="cpp", stdin="12.5\n", output="12.5\n12.5"),
    H("Нэг үг унших"),
    P("`cin >>` нь хоосон зай, мөр шилжүүлэлтийг алгасаад дараагийн үгийг уншина. Тиймээс нэр шиг нэг үг авахад тохиромжтой."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string name;
    cin >> name;
    cout << "Сайн уу, " << name << "!" << endl;
    return 0;
}''', language="cpp", stdin="Bat\n", output="Bat\nСайн уу, Bat!\n"),
    P("Энэ програмд `Bat Bold` гэж оруулбал зөвхөн `Bat` нь `name` хувьсагчид орно."),
    H("Бүтэн мөр унших"),
    P("Зайтай өгүүлбэрийг бүтнээр нь авахын тулд `getline` хэрэглэнэ."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string message;
    getline(cin, message);
    cout << message << endl;
    return 0;
}''', language="cpp", stdin="Hello, C++ world!\n", output="Hello, C++ world!\nHello, C++ world!\n"),
    H("cin ба getline-ийг хамт хэрэглэх"),
    N("`cin >>` тоо уншсаны дараа тухайн мөрийн төгсгөлийн шинэ мөр оролтод үлдэнэ. Үүний дараа шууд `getline` дуудвал тэр хоосон мөрийг уншиж магадгүй. Иймд `getline`-ийн өмнө `cin.ignore();` гэж бичиж тэр шинэ мөрийг алгасна."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    int age;
    string city;
    cin >> age;
    cin.ignore();
    getline(cin, city);
    cout << age << ": " << city << endl;
    return 0;
}''', language="cpp", stdin="16\nUlaanbaatar hot\n", output="16\nUlaanbaatar hot\n16: Ulaanbaatar hot\n"),
    P("Энэ жишээнд `cin.ignore()` нь тооны дараах шинэ мөрийг алгасаж, `getline`-д хотын бүтэн нэрийг унших боломж олгож байна."),
    H("Олимпиадын оролтын хэв маяг"),
    P("Бодлогын өгүүлбэр оролтын дарааллыг заана. Ихэнхдээ тоонуудыг зай эсвэл шинэ мөрөөр тусгаарлан өгдөг бөгөөд програм нэмэлт тайлбар хэвлэх шаардлагагүй."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b << endl;
    return 0;
}''', language="cpp", stdin="7\n9\n", output="7\n9\n16\n"),
    P("Дээрх оролтод хоёр тоо тус тусын мөрөнд байгаа ч `cin >> a >> b` хоёуланг нь уншина. Олимпиадад хариуг шаардсан хэлбэрээр нь хэвлээрэй."),
    H("Дүгнэлт"),
    L([
        "`cin >>` тоо болон нэг үг уншина; нэг мөрөнд олон хувьсагч уншиж болно.",
        "`getline(cin, text)` зайтай бүтэн мөр уншина.",
        "`cin >>`-ийн дараа `getline` дуудахдаа үлдсэн шинэ мөрийг `cin.ignore()`-оор алгас.",
    ]),
])
