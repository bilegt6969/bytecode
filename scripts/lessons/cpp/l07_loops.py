from mk import H, P, N, L, C, lesson

LESSON = lesson("cpp-loops", "C++ Давталт", "Loops", "C++ Loops", [
    P("Давталт нь ижил үйлдлийг олон удаа гүйцэтгэнэ. Тоо тоолох, нийлбэр олох, өгөгдөл шалгахад давталт их хэрэгтэй."),
    H("for давталт"),
    P("`for` хаалтад эхлэх утга, үргэлжлэх нөхцөл, алхмыг энэ дарааллаар бичнэ. Нөхцөл үнэн байх бүрд бие доторх код ажиллаад, дараа нь алхам ажиллана."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << endl;
    }
    return 0;
}''', language="cpp"),
    P("Энд `i` эхлээд 1 байна. Давталт бүрийн дараа нэгээр нэмэгдэнэ. `i` 6 болоход нөхцөл худал болж, давталт дуусна."),
    H("Буурахаар тоолох"),
    P("Тоолуурыг хасах алхмаар өөрчилж болно. Эхлэх утга нь нөхцөлийг хангаж байгаа эсэхийг шалгаарай."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    for (int i = 5; i >= 1; i--) {
        cout << i << endl;
    }
    cout << "Эхэл!" << endl;
    return 0;
}''', language="cpp"),
    H("1-ээс n хүртэлх нийлбэр"),
    P("Оролтоор `n` авч, 1-ээс `n` хүртэлх бүх тоог нийлбэрт нэмье. Нийлбэрийг давталтаас өмнө 0 болгож эхлүүлнэ."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int sum = 0;
    for (int i = 1; i <= n; i++) {
        sum += i;
    }
    cout << sum << endl;
    return 0;
}''', language="cpp", stdin="5\n", output="5\n15\n"),
    P("Оролтод 5 өгсөн тул програм `1 + 2 + 3 + 4 + 5`-ыг бодож, 15 гэж хэвлэв."),
    H("while давталт"),
    P("`while` нь хаалтад байгаа нөхцөл үнэн үед давтана. Нөхцөлд оролцож байгаа утга давталт бүрд өөрчлөгдөж байгааг нягтлаарай."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int i = 1;
    while (i <= 3) {
        cout << i << endl;
        i++;
    }
    return 0;
}''', language="cpp"),
    P("Тоолуурыг нэмэхгүй бол `i <= 3` үргэлж үнэн хэвээр үлдэж, давталт зогсохгүй."),
    H("do-while давталт"),
    P("`do-while` эхлээд биеийг нь ажиллуулаад дараа нь нөхцөлийг шалгадаг. Тиймээс нөхцөл эхнээсээ худал байсан ч нэг удаа ажиллана."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int i = 5;
    do {
        cout << i << endl;
        i++;
    } while (i <= 3);
    return 0;
}''', language="cpp"),
    P("Нөхцөл худал тул давталт дахин ажиллахгүй. `do-while`-ийн нөхцөлийн төгсгөлд цэг таслал тавина."),
    H("Давталтаас гарах"),
    P("`break` нь хамгийн доторх давталтыг шууд дуусгана. Тодорхой утга олоод хайлтыг зогсооход хэрэглэж болно."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        if (i == 4) {
            break;
        }
        cout << i << endl;
    }
    return 0;
}''', language="cpp"),
    H("Нэг алхмыг алгасах"),
    P("`continue` тухайн алхмын үлдсэн кодыг алгасаад дараагийн алхам руу шилжинэ."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        if (i == 3) {
            continue;
        }
        cout << i << endl;
    }
    return 0;
}''', language="cpp"),
    H("Давхар давталт"),
    P("Нэг давталтын дотор өөр давталт бичиж болно. Гаднах давталтын алхам бүрд доторх давталт бүтэн ажиллана."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    for (int row = 1; row <= 4; row++) {
        for (int col = 1; col <= row; col++) {
            cout << "*";
        }
        cout << endl;
    }
    return 0;
}''', language="cpp"),
    H("Зогсохгүй давталтаас болгоомжил"),
    N("Давталтын нөхцөл хэзээ ч худал болохгүй бол програм зогсохгүй. Ийм алдаа гаргахгүйн тулд давталтын хувьсагч хаана, хэрхэн өөрчлөгдөж байгааг шалгаарай."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int i = 1;
    while (i > 0) {
        cout << i << endl;
    }
    return 0;
}''', language="cpp", run=False),
    H("Дүгнэлт"),
    L([
        "`for`, `while`, `do-while` нь үйлдлийг давтан ажиллуулна.",
        "`break` давталтыг дуусгаж, `continue` дараагийн алхам руу шилжүүлнэ.",
        "Нөхцөл хэзээ худал болох, тоолуур хэрхэн өөрчлөгдөхийг шалга.",
    ]),
])
