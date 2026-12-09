from mk import H, P, N, L, C, lesson

LESSON = lesson("cpp-arrays", "C++ Массив", "Arrays", "C++ Arrays", [
    P("Массив нэг төрлийн олон утгыг нэг нэрээр хадгална. Эхлээд тогтмол хэмжээтэй массивтай ажиллая."),
    H("Массив зарлах"),
    P("`int a[5]` нь таван бүхэл тоо хадгалах массив үүсгэнэ. Эхлэх утгуудыг `{}` хаалтад өгч болно."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a[5] = {4, 7, 2, 9, 1};
    cout << a[0] << endl;
    cout << a[4] << endl;
    return 0;
}''', language="cpp"),
    H("Индекс тэгээс эхэлнэ"),
    P("Эхний элемент `a[0]`, хоёр дахь нь `a[1]` байна. Таван элементтэй массивын зөв индекс 0-оос 4 хүртэл."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a[5] = {4, 7, 2, 9, 1};
    for (int i = 0; i < 5; i++) {
        cout << i << ": " << a[i] << endl;
    }
    return 0;
}''', language="cpp"),
    P("Массивын утгыг индексээр нь сонгож өөрчилнө."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a[3] = {10, 20, 30};
    a[1] = 25;
    cout << a[1] << endl;
    return 0;
}''', language="cpp"),
    H("Массивын элементүүдээр давтах"),
    P("Индекс 0-оос эхэлдэг тул `i = 0`-оос эхлээд хэмжээ хүрэхээс өмнө зогсоно."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a[5] = {4, 7, 2, 9, 1};
    for (int i = 0; i < 5; i++) {
        cout << a[i] << endl;
    }
    return 0;
}''', language="cpp"),
    H("Нийлбэр олох"),
    P("Элемент бүрийг давталтаар нийлбэрт нэмнэ. `sum`-ийг 0-оос эхлүүлэхээ бүү мартаарай."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a[5] = {4, 7, 2, 9, 1};
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum += a[i];
    }
    cout << sum << endl;
    return 0;
}''', language="cpp"),
    H("Хамгийн их утга"),
    P("Эхний элементээ одоогийн хамгийн их утга гэж авч, бусадтай нь харьцуулна."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a[5] = {4, 7, 2, 9, 1};
    int maximum = a[0];
    for (int i = 1; i < 5; i++) {
        if (a[i] > maximum) {
            maximum = a[i];
        }
    }
    cout << maximum << endl;
    return 0;
}''', language="cpp"),
    H("Дундаж олох"),
    P("Дундаж нь нийлбэрийг элементийн тоонд хуваасантай тэнцүү. Бутархай хариу гаргахын тулд хуваагчийг `5.0` гэж бичив."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int a[5] = {4, 7, 2, 9, 1};
    int sum = 0;
    for (int i = 0; i < 5; i++) {
        sum += a[i];
    }
    double average = sum / 5.0;
    cout << average << endl;
    return 0;
}''', language="cpp"),
    H("Оролтоор массив дүүргэх"),
    P("Массивын хэмжээг урьдчилан тогтооно. Энэ жишээнд `n` 100-аас ихгүй гэсэн нөхцөлтэй."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int a[100];
    for (int i = 0; i < n; i++) {
        cin >> a[i];
    }
    for (int i = 0; i < n; i++) {
        cout << a[i] << endl;
    }
    return 0;
}''', language="cpp", stdin="4\n8 3 6 2\n", output="4\n8 3 6 2\n8\n3\n6\n2"),
    P("Эхний мөрөнд `n`, дараагийн мөрөнд массивын утгуудыг өгнө. Програм утгуудыг тус бүр нэг мөрөөр хэвлэв."),
    H("Индексийн хязгаар"),
    N("Массивын гаднах индексийг ашиглаж болохгүй. Жишээ нь `int a[5]` массивт `a[5]` гэж хандах нь тодорхойгүй үйлдэл бөгөөд буруу үр дүн гаргах эсвэл програмыг доголдуулж болно."),
    H("Массивын хэмжээ тогтмол"),
    P("Энгийн C++ массивын хэмжээг зарлахдаа тогтооно. Оролтын хэмжээ өөрчлөгддөг бодлогод дараагийн хичээлээр үзэх `vector` илүү тохиромжтой."),
    H("Дүгнэлт"),
    L([
        "Массив ижил төрлийн олон утгыг хадгална.",
        "Индекс 0-оос эхэлдэг; хэмжээ нь 5 бол индекс 0-4 байна.",
        "Давталтаар элемент бүрийг уншиж, нийлбэр эсвэл хамгийн их утгыг олж болно.",
    ]),
])
