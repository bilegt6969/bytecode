from mk import H, P, N, L, C, lesson

LESSON = lesson("cpp-strings", "C++ Тэмдэгт мөр", "Strings", "C++ Strings", [
    P("`string` нь үсэг, тэмдэгтүүдийн дарааллыг хадгална. Ашиглахын тулд `<string>` санг оруулна."),
    H("Тэмдэгт мөр зарлах"),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string greeting = "Hello";
    cout << greeting << endl;
    return 0;
}''', language="cpp"),
    H("Мөрүүдийг залгах"),
    P("`+` оператор хоёр мөрийг залгана. Үгсийн хооронд зай хэрэгтэй бол зайг тусад нь залгаарай."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string first = "Bat";
    string last = "Bold";
    string full_name = first + " " + last;
    cout << full_name << endl;
    return 0;
}''', language="cpp"),
    H("Урт олох"),
    P("`.length()` болон `.size()` нь мөрийн уртыг буцаана. Эдгээр нь ижил утгатай."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string word = "hello";
    cout << word.length() << endl;
    cout << word.size() << endl;
    return 0;
}''', language="cpp"),
    H("Индексээр тэмдэгт авах"),
    P("Мөрийн эхний тэмдэгтийн индекс 0 байна. Индексээр авах жишээнд латин үсэг хэрэглэе."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string word = "hello";
    cout << word[0] << endl;
    cout << word[4] << endl;
    return 0;
}''', language="cpp"),
    H("Тэмдэгт бүрээр давтах"),
    P("`i`-г 0-ээс мөрийн урт хүртэл өөрчлөөд `word[i]` тэмдэгтийг нэг нэгээр нь авч болно."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string word = "hello";
    for (int i = 0; i < word.length(); i++) {
        cout << word[i] << endl;
    }
    return 0;
}''', language="cpp"),
    H("Мөрийн хэсэг авах"),
    P("`.substr(эхлэх_индекс, урт)` нь заасан хэсгийг буцаана. Индекс нь 0-ээс эхэлнэ."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string word = "computer";
    cout << word.substr(0, 3) << endl;
    cout << word.substr(3, 4) << endl;
    return 0;
}''', language="cpp"),
    H("Дэд мөр хайх"),
    P("`.find()` олсон хэсгийн эхлэх индексийг буцаана. Олдоогүй бол `string::npos` утгыг буцаадаг."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string sentence = "hello world";
    size_t position = sentence.find("world");
    if (position != string::npos) {
        cout << position << endl;
    }
    return 0;
}''', language="cpp"),
    P("Хайлтын үр дүнг `string::npos`-той харьцуулж байж олдсон эсэхийг шийднэ."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string sentence = "hello world";
    if (sentence.find("cat") == string::npos) {
        cout << "Олдсонгүй" << endl;
    }
    return 0;
}''', language="cpp"),
    H("Хоёр мөр харьцуулах"),
    P("`==` нь хоёр мөр ижил эсэхийг шалгана. Том, жижиг үсгийг ялгадаг."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string answer = "yes";
    if (answer == "yes") {
        cout << "Зөв" << endl;
    }
    return 0;
}''', language="cpp"),
    H("Кирилл үсгийн урт"),
    N("UTF-8 кодчилолд монгол кирилл үсэг ихэвчлэн 2 байт эзэлдэг. Тиймээс `string(\"Сайн\").length()` нь 4 биш 8 гэж хэвлэнэ; кирилл мөрийг индексээр авах, хэмжихдээ болгоомжлоорой. Энд урт тоолох, индекс хэрэглэх жишээнд латин текст ашигласан."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    cout << string("Сайн").length() << endl;
    return 0;
}''', language="cpp"),
    H("Мөрөөр бүтэн мөр унших"),
    P("`cin >> name` зай хүртэл уншдаг. Зайтай бүтэн мөр авах бол `getline(cin, line)` хэрэглэнэ."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    string line;
    getline(cin, line);
    cout << line << endl;
    return 0;
}''', language="cpp", stdin="hello world\n", output="hello world\nhello world"),
    P("Эхлээд `cin >> n` хэрэглэсний дараа шууд `getline` дуудах үед үлдсэн шинэ мөрийг уншиж болзошгүй. Тэгвэл `getline`-ийн өмнө `cin.ignore()` гэж бичиж тэр тэмдэгтийг алгасна."),
    H("Дүгнэлт"),
    L([
        "`string` мөр хадгалж, `+`-ээр залгана.",
        "`.length()`, индекс, `.substr()`, `.find()` нь мөрийн урт, хэсэг, тэмдэгтийг боловсруулахад тусална.",
        "Кирилл үсгийн байтын урт өөр байдаг тул индекс, уртын жишээнд латин текст хэрэглэ.",
    ]),
])
