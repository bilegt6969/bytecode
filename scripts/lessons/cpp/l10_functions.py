from mk import H, P, N, L, C, lesson

LESSON = lesson("cpp-functions", "C++ Функц", "Functions", "C++ Functions", [
    P("Функц нь тодорхой ажлыг гүйцэтгэх нэртэй кодын хэсэг юм. Давтагдах үйлдлийг функцэд оруулбал код эмх цэгцтэй болно."),
    H("Функц тодорхойлох"),
    P("Функцийг `main`-ээс өмнө тодорхойлбол `main` дотроос шууд дуудаж болно."),
    C(r'''#include <iostream>
using namespace std;

void greet() {
    cout << "Сайн уу!" << endl;
}

int main() {
    greet();
    return 0;
}''', language="cpp"),
    H("Утга буцаадаггүй функц"),
    P("`void` гэдэг нь функц утга буцаахгүй гэсэн үг. Ажиллуулахдаа нэрийнх нь ард хаалт бичиж дуудна."),
    C(r'''#include <iostream>
using namespace std;

void show_message() {
    cout << "Програм эхэллээ." << endl;
}

int main() {
    show_message();
    show_message();
    return 0;
}''', language="cpp"),
    H("Параметр дамжуулах"),
    P("Параметр нь функцэд гаднаас утга өгөх боломж олгоно. Функцийн тодорхойлолтод төрлийг нь хамт бичнэ."),
    C(r'''#include <iostream>
using namespace std;

void print_number(int number) {
    cout << number << endl;
}

int main() {
    print_number(7);
    print_number(12);
    return 0;
}''', language="cpp"),
    H("Утга буцаах"),
    P("`int` зэрэг төрлийг функцийн өмнө бичвэл тухайн төрөлтэй утга буцаана. `return` буцаах утгыг заана."),
    C(r'''#include <iostream>
using namespace std;

int square(int number) {
    return number * number;
}

int main() {
    cout << square(5) << endl;
    return 0;
}''', language="cpp"),
    H("Буцаасан утгыг ашиглах"),
    P("Функцийн үр дүнг хувьсагчид хадгалах эсвэл өөр үйлдэлд шууд ашиглаж болно."),
    C(r'''#include <iostream>
using namespace std;

int add(int first, int second) {
    return first + second;
}

int main() {
    int total = add(8, 6);
    cout << total << endl;
    return 0;
}''', language="cpp"),
    H("Утгаар дамжуулах"),
    P("Энгийн параметрийг утгаар дамжуулахад функц өөрийн хуулбарыг авна. Функц доторх өөрчлөлт эх хувьсагчид нөлөөлөхгүй."),
    C(r'''#include <iostream>
using namespace std;

void change_number(int number) {
    number = 99;
}

int main() {
    int value = 5;
    change_number(value);
    cout << value << endl;
    return 0;
}''', language="cpp"),
    H("Лавлагаагаар дамжуулах"),
    P("Параметрийн төрлийн ард `&` тавибал функц эх хувьсагчтай ажиллана. Тэгэхээр функцийн өөрчлөлт гаднаас харагдана."),
    C(r'''#include <iostream>
using namespace std;

void change_number(int& number) {
    number = 99;
}

int main() {
    int value = 5;
    change_number(value);
    cout << value << endl;
    return 0;
}''', language="cpp"),
    H("Хоёр утгыг солих"),
    P("Лавлагаа ашиглан хоёр хувьсагчийн утгыг функц дотор сольж болно. Түр хадгалах хувьсагч нэг утгыг алдахаас сэргийлнэ."),
    C(r'''#include <iostream>
using namespace std;

void swap_values(int& first, int& second) {
    int temporary = first;
    first = second;
    second = temporary;
}

int main() {
    int a = 3;
    int b = 8;
    swap_values(a, b);
    cout << a << " " << b << endl;
    return 0;
}''', language="cpp"),
    H("Функцийн зарлал"),
    P("Функцийг `main`-ийн дараа тодорхойлох бол өмнө нь зарлалыг нь бичнэ. Зарлалын төгсгөлд цэг таслал тавина."),
    C(r'''#include <iostream>
using namespace std;

int multiply(int first, int second);

int main() {
    cout << multiply(4, 6) << endl;
    return 0;
}

int multiply(int first, int second) {
    return first * second;
}''', language="cpp"),
    H("Хоёр тооны ихийг олох"),
    P("Нөхцөлийг функцэд нэг удаа бичээд өөр өөр утгаар дахин ашиглаж болно."),
    C(r'''#include <iostream>
using namespace std;

int maximum_of_two(int first, int second) {
    if (first > second) {
        return first;
    }
    return second;
}

int main() {
    cout << maximum_of_two(7, 11) << endl;
    return 0;
}''', language="cpp"),
    N("Функцийн зарлал, тодорхойлолтын параметрийн төрөл болон дараалал ижил байх ёстой. `return`-ийн дараах код тухайн дуудалтад ажиллахгүй."),
    H("Дүгнэлт"),
    L([
        "Функц тодорхой ажлыг нэрлэж, дахин ашиглах боломж олгоно.",
        "`void` утга буцаахгүй; бусад төрөлтэй функц `return`-ээр утга буцаана.",
        "`&` параметрээр дамжуулбал функц эх хувьсагчийн утгыг өөрчилж чадна.",
    ]),
])
