from mk import H, P, N, L, T, C, lesson

LESSON = lesson("cpp-conditions", "C++ Нөхцөл", "Conditions", "C++ If...Else", [
    P("Нөхцөлийн тусламжтай програм аль кодыг ажиллуулахаа сонгоно. `if` нь нөхцөл үнэн үед `{}` хаалтад бичсэн кодыг ажиллуулдаг."),
    H("Харьцуулах оператор"),
    T(
        ["Оператор", "Утга"],
        [
            ["`==`", "Тэнцүү"],
            ["`!=`", "Тэнцүү биш"],
            ["`>`", "Их"],
            ["`<`", "Бага"],
            ["`>=`", "Их буюу тэнцүү"],
            ["`<=`", "Бага буюу тэнцүү"],
        ],
    ),
    P("Харьцуулалтын үр дүн `true` эсвэл `false` байна. C++ `bool` утгыг энгийнээр хэвлэхэд `true` нь `1`, `false` нь `0` гэж гарна."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    cout << (8 > 3) << endl;
    cout << (8 == 3) << endl;
    return 0;
}''', language="cpp"),
    H("if"),
    P("`if`-ийн дараах хаалтад нөхцөл бичнэ. Нөхцөл үнэн бол `{}` хаалтад байгаа код ажиллана."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int age = 16;
    if (age >= 13) {
        cout << "Сурагч" << endl;
    }
    return 0;
}''', language="cpp"),
    H("if ба else"),
    P("Нөхцөл үнэн болон худал хоёр тохиолдолд өөр өөр код ажиллуулахдаа `else` нэмнэ."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int number = 7;
    if (number % 2 == 0) {
        cout << "Тэгш" << endl;
    } else {
        cout << "Сондгой" << endl;
    }
    return 0;
}''', language="cpp"),
    H("Олон нөхцөл шалгах"),
    P("Эхний нөхцөл худал бол дараагийнхыг `else if`-ээр шалгана. Аль нь ч үнэн биш бол `else` ажиллана."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int temperature = 18;
    if (temperature >= 25) {
        cout << "Дулаан" << endl;
    } else if (temperature >= 10) {
        cout << "Сэрүүхэн" << endl;
    } else {
        cout << "Хүйтэн" << endl;
    }
    return 0;
}''', language="cpp"),
    P("Нөхцөлийг дээрээс доош шалгадаг. Эхний үнэн нөхцөлийн кодыг ажиллуулаад бусад салааг алгасана."),
    N("Сонголт бүрийн кодыг `{` ба `}` хаалтад бичээрэй. Хаалтыг орхивол зөвхөн дараагийн нэг заавар нөхцөлд хамаарч, бусад мөр хүссэнээс өөр үед ажиллаж магадгүй."),
    H("Нөхцөлүүдийг холбох"),
    P("`&&` нь хоёр нөхцөл хоёулаа үнэн үед үнэн. `||` нь дор хаяж нэг нөхцөл үнэн үед үнэн. `!` нөхцөлийн утгыг эсрэг болгоно."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int age = 16;
    bool has_ticket = true;
    cout << (age >= 13 && has_ticket) << endl;
    cout << (age < 10 || age > 60) << endl;
    cout << !has_ticket << endl;
    return 0;
}''', language="cpp"),
    P("Хаалтаар тус тусын нөхцөлийг бүлэглэв. Ингэснээр урт нөхцөлийг унших, шалгахад хялбар болно."),
    H("Үсгэн дүн"),
    P("Онооны завсрыг дарааллаар шалгаж үсгэн дүн гаргаж болно. Энэ жишээнд `A`-аас `F` хүртэлх латин үсэг хэвлэнэ."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int score;
    cin >> score;
    if (score >= 90) {
        cout << "A" << endl;
    } else if (score >= 80) {
        cout << "B" << endl;
    } else if (score >= 70) {
        cout << "C" << endl;
    } else if (score >= 60) {
        cout << "D" << endl;
    } else {
        cout << "F" << endl;
    }
    return 0;
}''', language="cpp", stdin="85\n", output="85\nB\n"),
    H("switch"),
    P("Нэг хувьсагчийн тодорхой утгуудыг сонгоход `switch` тохиромжтой. Таарсан `case`-ийн дараа `break` тавьж тухайн сонголтыг дуусгана."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int day = 2;
    switch (day) {
        case 1:
            cout << "Даваа" << endl;
            break;
        case 2:
            cout << "Мягмар" << endl;
            break;
        default:
            cout << "Бусад өдөр" << endl;
    }
    return 0;
}''', language="cpp"),
    N("`break`-ийг мартвал програм дараагийн `case`-ийн код руу үргэлжлэн орж болно. Аль ч `case` таарахгүй үед `default` ажиллана."),
    H("= ба == хоёрын ялгаа"),
    P("`=` нь хувьсагчид утга оноодог бол `==` хоёр утга тэнцүү эсэхийг шалгана. Нөхцөлд тэнцүү эсэхийг шалгахдаа `==` бичээрэй."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int x = 5;
    if (x == 5) {
        cout << "x нь 5" << endl;
    }
    return 0;
}''', language="cpp"),
    N("`if (x = 5)` нь хөрвүүлэлтийн алдаа биш: `x`-д `5` оноогоод, тэгээс ялгаатай утгыг үнэн гэж үздэг тул салаа үргэлж ажиллана. Ихэнхдээ энэ нь `==`-ийн оронд `=` бичсэн алдаа байдаг."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int x = 0;
    if (x = 5) {
        cout << "Нөхцөл үнэн" << endl;
    }
    cout << "x = " << x << endl;
    return 0;
}''', language="cpp"),
    H("Дүгнэлт"),
    L([
        "`if`, `else if`, `else` нөхцөлөөс хамаарч өөр код ажиллуулна.",
        "`==` тэнцүү эсэхийг шалгадаг; `=` утга оноодог.",
        "`&&`, `||`, `!` нөхцөлүүдийг холбож, эсрэг утга гаргана; `switch` сонголт бүрт `break` хэрэглэнэ.",
    ]),
])
