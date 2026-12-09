from mk import H, P, N, L, C, lesson

LESSON = lesson("cpp-vectors", "C++ Vector", "Vectors", "C++ Vector", [
    P("`vector` нь массив шиг олон ижил төрлийн утга хадгална. Харин ажиллаж байх үед хэмжээгээ өөрчилж чаддаг."),
    H("Vector зарлах"),
    P("`vector` ашиглахын тулд `<vector>` санг оруулна. Доорх жишээнд дөрвөн бүхэл тоотой vector үүсгэв."),
    C(r'''#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {4, 7, 2, 9};
    cout << numbers[0] << endl;
    return 0;
}''', language="cpp"),
    H("Элемент нэмэх"),
    P("`.push_back()` нь vector-ийн төгсгөлд шинэ элемент нэмнэ."),
    C(r'''#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers;
    numbers.push_back(5);
    numbers.push_back(8);
    cout << numbers[0] << " " << numbers[1] << endl;
    return 0;
}''', language="cpp"),
    H("Хэмжээг авах"),
    P("`.size()` нь одоогийн элементийн тоог буцаана. Энэ утгаар давталтын төгсгөлийг тохируулж болно."),
    C(r'''#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {3, 6, 9};
    cout << numbers.size() << endl;
    for (int i = 0; i < numbers.size(); i++) {
        cout << numbers[i] << endl;
    }
    return 0;
}''', language="cpp"),
    H("Индексээр хандах"),
    P("Массивын адил vector-ийн индекс 0-оос эхэлнэ. `numbers[i]` нь `i` дугаартай элементийг авна."),
    C(r'''#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {10, 20, 30};
    numbers[1] = 25;
    cout << numbers[1] << endl;
    return 0;
}''', language="cpp"),
    H("Range-based for"),
    P("Бүх элементийг индекс бичилгүйгээр авахдаа range-based `for` хэрэглэж болно."),
    C(r'''#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {4, 7, 2};
    for (int number : numbers) {
        cout << number << endl;
    }
    return 0;
}''', language="cpp"),
    H("Оролтын тоогоор утга унших"),
    P("Хэмжээг оролтоор авч, утга бүрийг `.push_back()`-ээр нэмнэ. Эхлээд хоосон vector үүсгэнэ."),
    C(r'''#include <iostream>
#include <vector>
using namespace std;

int main() {
    int n;
    cin >> n;
    vector<int> numbers;
    for (int i = 0; i < n; i++) {
        int value;
        cin >> value;
        numbers.push_back(value);
    }
    for (int number : numbers) {
        cout << number << endl;
    }
    return 0;
}''', language="cpp", stdin="3\n6 1 4\n", output="3\n6 1 4\n6\n1\n4"),
    H("Эрэмбэлэх"),
    P("`sort` функцийг `<algorithm>` сангаас авна. Өсөхөөр эрэмбэлэхдээ эхний элементээс төгсгөлийн дараах байрлал хүртэлх хязгаарыг өгнө."),
    C(r'''#include <algorithm>
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {7, 2, 5, 1};
    sort(numbers.begin(), numbers.end());
    for (int number : numbers) {
        cout << number << " ";
    }
    cout << endl;
    return 0;
}''', language="cpp"),
    H("Хязгаартай хандах"),
    P("`[]` индексийн хязгаарыг шалгадаггүй. Харин `.at()` шалгаж, хязгаараас гарвал `out_of_range` алдаа үүсгэнэ."),
    C(r'''#include <iostream>
#include <stdexcept>
#include <vector>
using namespace std;

int main() {
    vector<int> numbers = {2, 4};
    try {
        cout << numbers.at(5) << endl;
    } catch (const out_of_range&) {
        cout << "Индекс хязгаараас гарлаа" << endl;
    }
    return 0;
}''', language="cpp"),
    H("Массив ба vector"),
    L([
        "Энгийн массивын хэмжээ зарлах үед тогтдог.",
        "`vector`-ийн хэмжээг `.push_back()`-ээр нэмэгдүүлж болно.",
        "Оролтын тоо өөрчлөгдөх бодлогод `vector` ихэвчлэн тохиромжтой.",
    ]),
    N("Хэмжээ нь урьдчилан мэдэгдэж байвал энгийн массив хангалттай. Vector сонгосон бол элемент нэмэх, тоолохдоо түүний `.push_back()` болон `.size()`-ийг ашигла."),
    H("Дүгнэлт"),
    L([
        "`vector` хэмжээ нь өөрчлөгдөх боломжтой элементүүдийн цуваа.",
        "`.push_back()` нэмнэ, `.size()` хэмжээг өгнө, индексээр элементэд хандана.",
        "`sort(numbers.begin(), numbers.end())` өсөхөөр эрэмбэлнэ; `.at()` хязгаарыг шалгана.",
    ]),
])
