from mk import H, P, N, L, T, C, lesson

LESSON = lesson("cpp-variables", "C++ Хувьсагч", "Variables", "C++ Variables", [
    P("Хувьсагч нь програм ажиллаж байх үед утга хадгалдаг нэртэй сав юм. C++-д хувьсагчийг хэрэглэхээсээ өмнө ямар төрлийн утга хадгалахыг зарлана."),
    H("Хувьсагч зарлах"),
    P("Эхлээд төрлийг, дараа нь хувьсагчийн нэрийг бичээд цэг таслалаар төгсөнө."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int age;
    age = 15;
    cout << age << endl;
    return 0;
}''', language="cpp"),
    P("`int age;` нь бүхэл тоо хадгалах `age` хувьсагчийг зарлаж байна. Дараагийн мөрөнд түүнд `15` гэсэн утга өгөөд хэвлэв."),
    H("Өгөгдлийн төрлүүд"),
    P("Хувьсагчийн төрөл нь ямар утга хадгалж болохыг тодорхойлно."),
    T(
        ["Төрөл", "Юу хадгалах вэ", "Жишээ"],
        [
            ["`int`", "Бүхэл тоо", "`int count = 12;`"],
            ["`double`", "Бутархай тоо", "`double price = 3.5;`"],
            ["`char`", "Нэг тэмдэгт", "`char grade = 'A';`"],
            ["`bool`", "Үнэн эсвэл худал", "`bool ready = true;`"],
            ["`string`", "Тэмдэгт мөр", '`string name = "Bat";`'],
        ],
    ),
    P("`string` төрөл ашиглахын тулд `#include <string>` мөрийг нэмнэ. Тэмдэгт мөрийг давхар хашилтад, `char`-ыг дан хашилтад бичдэг."),
    C(r'''#include <iostream>
#include <string>
using namespace std;

int main() {
    int age = 15;
    double height = 1.62;
    char grade = 'A';
    bool ready = true;
    string name = "Bat";
    cout << name << ", " << age << endl;
    cout << height << " " << grade << " " << ready << endl;
    return 0;
}''', language="cpp"),
    H("Утга оноох ба өөрчлөх"),
    P("`=` тэмдэг хувьсагчид утга онооно. Зарласны дараа утгыг нь дахин өөрчилж болно."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int score = 10;
    cout << score << endl;
    score = 25;
    cout << score << endl;
    return 0;
}''', language="cpp"),
    P("Эхний хэвлэлтэд `10`, дараагийнх нь `25` гарна. Хувьсагчийн шинэ утга хуучин утгыг орлоно."),
    H("Хэд хэдэн хувьсагч"),
    P("Ижил төрлийн хэд хэдэн хувьсагчийг нэг мөрөнд таслалаар тусгаарлан зарлаж болно."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int apples = 3, pears = 4, total = 0;
    total = apples + pears;
    cout << total << endl;
    return 0;
}''', language="cpp"),
    P("Энэ хэлбэрт зарласан хувьсагч бүр тусдаа нэртэй бөгөөд `int` төрлийн утга хадгална."),
    H("Тогтмол утга"),
    P("Өөрчлөгдөх ёсгүй утгыг `const` гэж зарлана. `const` хувьсагчид эхний утгыг заавал өгнө."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    const int days_in_week = 7;
    cout << days_in_week << endl;
    return 0;
}''', language="cpp"),
    P("Тогтмол утгыг өөрчлөхийг хөрвүүлэгч зөвшөөрөхгүй."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    const int days_in_week = 7;
    days_in_week = 8;
    cout << days_in_week << endl;
    return 0;
}''', language="cpp", error=True),
    H("Нэр сонгох"),
    P("Хувьсагчийн нэрийг утгыг нь ойлгомжтой илэрхийлэхээр сонгоорой. Англи үсгээр эхлүүлж, олон үгтэй нэрэнд `snake_case` хэрэглэж болно."),
    L([
        "`score`, `total_price`, `student_age` зэрэг нэр зөв.",
        "Нэр тоогоор эхэлж болохгүй: `2nd_score` буруу.",
        "Зай, цэг таслал болон `int`, `if` зэрэг түлхүүр үгийг нэрэнд хэрэглэж болохгүй.",
    ]),
    H("Эхний утгыг заавал өгөөрэй"),
    N("Зарлахдаа утга өгөөгүй хувьсагчийн утга тодорхойгүй, санамсаргүй мэт харагдаж болно. Түүнийг хэвлэх эсвэл тооцоонд ашиглахаасаа өмнө заавал утга оноогоорой."),
    C(r'''#include <iostream>
using namespace std;

int main() {
    int count = 0;
    cout << count << endl;
    return 0;
}''', language="cpp"),
    H("Дүгнэлт"),
    L([
        "Хувьсагчийг төрөл, нэрээр нь зарлаж, утга онооно.",
        "`int`, `double`, `char`, `bool`, `string` өөр өөр төрлийн утга хадгална.",
        "`const` хувьсагчийг өөрчилж болохгүй; бусад хувьсагчид эхний утгыг өг.",
    ]),
])
