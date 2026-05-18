// Dataset of Database Queries
const queryDatabase = [
    // 1. استعلامات الاختيار والتصفية (SELECT)
    {
        id: 1,
        type: 'select',
        title: 'استرجاع أعمدة محددة',
        shortDesc: 'جلب بيانات محددة بدلاً من كل الجدول.',
        query: 'SELECT first_name, email \nFROM students;',
        description: 'يُستخدم لجلب بعض الأعمدة المحددة (الاسم الأول والبريد الإلكتروني) من جدول الطلاب، مما يقلل العبء على قاعدة البيانات.',
        breakdown: [
            { code: 'SELECT first_name, email', desc: 'يحدد أننا نريد فقط عمودي الاسم الأول والبريد الإلكتروني.' },
            { code: 'FROM students', desc: 'يحدد الجدول المصدر للبيانات وهو جدول الطلاب (students).' }
        ],
        output: { columns: ['first_name', 'email'], rows: [['Ahmed', 'ahmed@gmail.com'], ['Sara', 'sara@yahoo.com']] }
    },
    {
        id: 2,
        type: 'select',
        title: 'تصفية البيانات (WHERE)',
        shortDesc: 'استخدام شرط WHERE لتصفية البيانات.',
        query: "SELECT * \nFROM students \nWHERE id = 1;",
        description: 'يقوم بجلب جميع بيانات الطالب الذي يحمل رقم التعريف (id) يساوي 1 فقط.',
        breakdown: [
            { code: 'SELECT *', desc: 'جلب جميع الأعمدة.' },
            { code: 'FROM students', desc: 'من جدول الطلاب.' },
            { code: 'WHERE id = 1', desc: 'الشرط: قم بإرجاع الصف الذي قيمة عمود id فيه تساوي 1.' }
        ],
        output: { columns: ['id', 'first_name', 'email'], rows: [[1, 'Ahmed', 'ahmed@gmail.com']] }
    },
    {
        id: 3,
        type: 'select',
        title: 'ترتيب النتائج (ORDER BY)',
        shortDesc: 'ترتيب البيانات تصاعدياً أو تنازلياً.',
        query: "SELECT * \nFROM students \nORDER BY last_name ASC;",
        description: 'يقوم بجلب بيانات الطلاب وترتيبها أبجدياً بناءً على الاسم الأخير.',
        breakdown: [
            { code: 'ORDER BY last_name', desc: 'يأمر قاعدة البيانات بترتيب النتائج بناءً على عمود الاسم الأخير.' },
            { code: 'ASC', desc: 'تحدد نوع الترتيب ليكون تصاعدياً (من أ إلى ي). يمكن استخدام DESC للترتيب التنازلي.' }
        ],
        output: { columns: ['id', 'first_name', 'last_name'], rows: [[3, 'Ali', 'Abdallah'], [1, 'Ahmed', 'Hassan']] }
    },
    {
        id: 4,
        type: 'select',
        title: 'تحديد عدد الصفوف (LIMIT)',
        shortDesc: 'اقتطاع عدد محدد من النتائج.',
        query: "SELECT * \nFROM students \nLIMIT 5;",
        description: 'يجلب أول 5 سجلات فقط من جدول الطلاب. مفيد جداً في صفحات الويب لتجنب تحميل آلاف السجلات مرة واحدة.',
        breakdown: [
            { code: 'LIMIT 5', desc: 'يأمر قاعدة البيانات بالتوقف بعد جلب أول 5 صفوف.' }
        ],
        output: { columns: ['id', 'first_name'], rows: [[1, 'Ahmed'], [2, 'Sara'], [3, 'Ali'], [4, 'Mona'], [5, 'Omar']] }
    },
    {
        id: 5,
        type: 'select',
        title: 'تجميع البيانات (GROUP BY)',
        shortDesc: 'حساب وإحصاء البيانات في مجموعات.',
        query: "SELECT dept_code, COUNT(*) \nFROM teachers \nGROUP BY dept_code;",
        description: 'يحسب عدد المعلمين في كل قسم عبر تجميع البيانات بناءً على كود القسم.',
        breakdown: [
            { code: 'COUNT(*)', desc: 'دالة حسابية لعد الصفوف في كل مجموعة.' },
            { code: 'GROUP BY dept_code', desc: 'تجميع البيانات وتقسيمها إلى مجموعات بناءً على رمز القسم.' }
        ],
        output: { columns: ['dept_code', 'COUNT(*)'], rows: [['MATH', '12'], ['SCI', '8'], ['ENG', '15']] }
    },
    {
        id: 6,
        type: 'select',
        title: 'تصفية المجموعات (HAVING)',
        shortDesc: 'شرط يطبق على المجموعات بعد الـ GROUP BY.',
        query: "SELECT dept_code, COUNT(*) \nFROM teachers \nGROUP BY dept_code \nHAVING COUNT(*) > 5;",
        description: 'يجلب الأقسام التي تحتوي على أكثر من 5 معلمين فقط. الفرق بين HAVING و WHERE هو أن HAVING يُطبق على المجموعات والدوال الحسابية.',
        breakdown: [
            { code: 'HAVING COUNT(*) > 5', desc: 'شرط تصفية للمجموعات: يعرض فقط المجموعات (الأقسام) التي زاد عدد المعلمين فيها عن 5.' }
        ],
        output: { columns: ['dept_code', 'COUNT(*)'], rows: [['MATH', '12'], ['ENG', '15']] }
    },

    // 2. استعلامات الربط (Joins Queries)
    {
        id: 7,
        type: 'join',
        title: 'الربط الداخلي (INNER JOIN)',
        shortDesc: 'يجلب الصفوف المتطابقة في الجدولين فقط.',
        query: "SELECT students.name, classes.class_describe \nFROM students \nINNER JOIN classes ON students.class_code = classes.class_code;",
        description: 'يربط بين جدول الطلاب وجدول الفصول لإظهار اسم الطالب ووصف فصله، مع إهمال الطلاب الذين ليس لهم فصول والفصول التي ليس بها طلاب.',
        breakdown: [
            { code: 'INNER JOIN classes', desc: 'القيام بربط من نوع متقاطع مع جدول الفصول.' },
            { code: 'ON students.class_code = classes.class_code', desc: 'شرط التطابق: كود الفصل عند الطالب يجب أن يطابق كود الفصل في جدول الفصول.' }
        ],
        output: { columns: ['name', 'class_describe'], rows: [['Ahmed', 'Math 101'], ['Sara', 'Biology 202']] }
    },
    {
        id: 8,
        type: 'join',
        title: 'الربط اليساري (LEFT JOIN)',
        shortDesc: 'يجلب كل بيانات الجدول الأيسر.',
        query: "SELECT teachers.name, departments.name \nFROM teachers \nLEFT JOIN departments ON teachers.dept_code = departments.code;",
        description: 'يجلب جميع المعلمين (حتى لو لم يتم تعيينهم لقسم بعد) واسم القسم إذا وجد (وإلا سيعود القيمة بـ NULL).',
        breakdown: [
            { code: 'LEFT JOIN departments', desc: 'احتفظ بكل سجلات الجدول الأيسر (المعلمين) وأحضر ما يطابقها من الجدول الأيمن (الأقسام).' }
        ],
        output: { columns: ['teachers.name', 'departments.name'], rows: [['Mr. Ali', 'Science'], ['Ms. Mona', 'NULL']] }
    },
    {
        id: 9,
        type: 'join',
        title: 'الربط اليميني (RIGHT JOIN)',
        shortDesc: 'يجلب كل بيانات الجدول الأيمن.',
        query: "SELECT * \nFROM orders \nRIGHT JOIN customers ON orders.customer_id = customers.id;",
        description: 'يجلب جميع العملاء (حتى لو لم يقوموا بأي طلبات) وبيانات طلباتهم المتطابقة.',
        breakdown: [
            { code: 'RIGHT JOIN customers', desc: 'احتفظ بكل سجلات الجدول الأيمن (العملاء) بغض النظر عن وجود تطابق في جدول الطلبات أم لا.' }
        ],
        output: { columns: ['order_id', 'customer_name'], rows: [[101, 'Ahmed'], ['NULL', 'Khaled']] }
    },

    // 3. لغة معالجة البيانات (DML)
    {
        id: 10,
        type: 'insert',
        title: 'إدخال بيانات (INSERT)',
        shortDesc: 'إضافة صفوف جديدة للجدول.',
        query: "INSERT INTO students (stud_id, first_name, email) \nVALUES (1, 'Ahmed', 'ahmed@gmail.com');",
        description: 'يُستخدم لإنشاء سجل طالب جديد بالقيم الممررة.',
        breakdown: [
            { code: 'INSERT INTO students', desc: 'تحديد جدول الطلاب لإدخال بيانات جديدة.' },
            { code: "VALUES (1, 'Ahmed', ...)", desc: 'القيم المراد إدخالها بالترتيب.' }
        ],
        output: { columns: ['Status'], rows: [['1 row inserted successfully.']] }
    },
    {
        id: 11,
        type: 'update',
        title: 'تعديل بيانات (UPDATE)',
        shortDesc: 'تغيير بيانات صفوف موجودة أصلاً.',
        query: "UPDATE students \nSET email = 'ahmed_new@gmail.com' \nWHERE stud_id = 1;",
        description: 'يحدث البريد الإلكتروني للطالب صاحب الـ id رقم 1 فقط. احذر نسيان جملة WHERE!',
        breakdown: [
            { code: 'SET email = ...', desc: 'تحديد العمود والقيمة الجديدة.' },
            { code: 'WHERE stud_id = 1', desc: 'يضمن أن التحديث سيحدث لطالب واحد فقط وليس جميع الطلاب.' }
        ],
        output: { columns: ['Status'], rows: [['1 row updated successfully.']] }
    },
    {
        id: 12,
        type: 'delete',
        title: 'حذف بيانات (DELETE)',
        shortDesc: 'حذف صفوف من الجدول.',
        query: "DELETE FROM students \nWHERE stud_id = 1;",
        description: 'يحذف سجل الطالب الذي رقمه 1 من قاعدة البيانات نهائياً.',
        breakdown: [
            { code: 'DELETE FROM students', desc: 'أمر الحذف من الجدول المذكور.' },
            { code: 'WHERE stud_id = 1', desc: 'شرط تحديد من الذي سيتم حذفه. بدون الشرط سيُحذف كل محتوى الجدول!' }
        ],
        output: { columns: ['Status'], rows: [['1 row deleted successfully.']] }
    },

    // 4. لغة تعريف البيانات (DDL)
    {
        id: 13,
        type: 'ddl',
        title: 'إنشاء قاعدة بيانات (CREATE DATABASE)',
        shortDesc: 'إنشاء مساحة تخزينية جديدة للقاعدة.',
        query: "CREATE DATABASE school_db;",
        description: 'يُنشئ قاعدة بيانات فارغة جديدة بالاسم المعطى.',
        breakdown: [
            { code: 'CREATE DATABASE', desc: 'أمر إنشاء قاعدة البيانات.' },
            { code: 'school_db', desc: 'اسم قاعدة البيانات المراد إنشاؤها.' }
        ],
        output: { columns: ['Status'], rows: [['Database created successfully.']] }
    },
    {
        id: 14,
        type: 'ddl',
        title: 'إنشاء جدول (CREATE TABLE)',
        shortDesc: 'بناء هيكل جدول جديد بمفاتيحه.',
        query: "CREATE TABLE students (\n    stud_id INT AUTO_INCREMENT,\n    first_name VARCHAR(50) NOT NULL,\n    email VARCHAR(100) UNIQUE,\n    class_code VARCHAR(10),\n    PRIMARY KEY (stud_id),\n    FOREIGN KEY (class_code) REFERENCES classes(class_code)\n);",
        description: 'يُنشئ جدول الطلاب ويحدد أنواع البيانات وشروطها مثل المفتاح الأساسي والأجنبي.',
        breakdown: [
            { code: 'AUTO_INCREMENT', desc: 'يجعل الرقم يتزايد تلقائياً (1, 2, 3...) عند كل إضافة جديدة.' },
            { code: 'NOT NULL', desc: 'يمنع أن يكون هذا الحقل فارغاً.' },
            { code: 'UNIQUE', desc: 'يضمن عدم تكرار القيمة (مثل البريد الإلكتروني).' },
            { code: 'PRIMARY KEY', desc: 'يحدد المفتاح الأساسي للجدول.' },
            { code: 'FOREIGN KEY', desc: 'يحدد عموداً كمفتاح أجنبي للربط بجدول آخر.' }
        ],
        output: { columns: ['Status'], rows: [['Table students created successfully.']] }
    },
    {
        id: 15,
        type: 'ddl',
        title: 'إضافة عمود للجدول (ALTER ADD)',
        shortDesc: 'تعديل هيكل الجدول بإضافة عمود.',
        query: "ALTER TABLE students ADD phone_number VARCHAR(15);",
        description: 'يضيف عموداً جديداً لرقم الهاتف إلى جدول موجود بالفعل.',
        breakdown: [
            { code: 'ALTER TABLE students', desc: 'أمر التعديل على هيكل الجدول المسمى students.' },
            { code: 'ADD phone_number VARCHAR(15)', desc: 'إضافة عمود باسم phone_number يقبل نصوص بطول أقصاه 15 حرفاً.' }
        ],
        output: { columns: ['Status'], rows: [['Column added successfully.']] }
    },
    {
        id: 16,
        type: 'ddl',
        title: 'تعديل عمود (ALTER MODIFY)',
        shortDesc: 'تغيير نوع بيانات عمود موجود.',
        query: "ALTER TABLE students MODIFY COLUMN email VARCHAR(150);",
        description: 'يقوم بزيادة الطول المسموح به في عمود البريد الإلكتروني إلى 150 حرفاً.',
        breakdown: [
            { code: 'MODIFY COLUMN', desc: 'يخبر قاعدة البيانات برغبتنا في تعديل خصائص عمود موجود سلفاً.' }
        ],
        output: { columns: ['Status'], rows: [['Column modified successfully.']] }
    },
    {
        id: 17,
        type: 'ddl',
        title: 'حذف عمود (ALTER DROP)',
        shortDesc: 'مسح عمود بالكامل من الجدول.',
        query: "ALTER TABLE students DROP COLUMN phone_number;",
        description: 'يحذف عمود رقم الهاتف بجميع بياناته من الجدول.',
        breakdown: [
            { code: 'DROP COLUMN', desc: 'الأمر المخصص لإزالة الأعمدة من الجدول.' }
        ],
        output: { columns: ['Status'], rows: [['Column dropped successfully.']] }
    },
    {
        id: 18,
        type: 'ddl',
        title: 'حذف جدول (DROP TABLE)',
        shortDesc: 'تدمير الجدول بهيكله وبياناته.',
        query: "DROP TABLE students;",
        description: 'عملية خطيرة تقوم بمسح الجدول بالكامل، بما في ذلك هيكله وجميع البيانات بداخله دون رجعة.',
        breakdown: [
            { code: 'DROP TABLE', desc: 'يمسح الجدول من قاعدة البيانات نهائياً.' }
        ],
        output: { columns: ['Status'], rows: [['Table dropped.']] }
    },
    {
        id: 19,
        type: 'ddl',
        title: 'تفريغ الجدول (TRUNCATE)',
        shortDesc: 'مسح البيانات مع إبقاء الهيكل.',
        query: "TRUNCATE TABLE students;",
        description: 'يقوم بمسح جميع صفوف البيانات بسرعة عالية جداً لكنه يبقي على الجدول فارغاً كما هو ليكون جاهزاً لإدخال بيانات جديدة.',
        breakdown: [
            { code: 'TRUNCATE', desc: 'يمسح السجلات وُيصفّر عداد الـ AUTO_INCREMENT ولكنه لا يمسح الجدول نفسه.' }
        ],
        output: { columns: ['Status'], rows: [['Table truncated.']] }
    },

    // 5. لغة التحكم بالبيانات (DCL)
    {
        id: 20,
        type: 'dcl',
        title: 'منح صلاحيات (GRANT)',
        shortDesc: 'إعطاء مستخدم إذن القراءة والإضافة.',
        query: "GRANT SELECT, INSERT ON school_db.* TO 'username'@'localhost';",
        description: 'يسمح لمستخدم معين بالقيام باستعلامات العرض والإدخال فقط على قاعدة بيانات المدرسة.',
        breakdown: [
            { code: 'GRANT SELECT, INSERT', desc: 'المنح مقتصر على نوعين من الاستعلامات فقط.' },
            { code: 'ON school_db.*', desc: 'تطبيق الصلاحية على جميع الجداول (*) داخل قاعدة البيانات المحددة.' },
            { code: "TO 'username'@'localhost'", desc: 'تحديد المستخدم المستفيد من المنحة.' }
        ],
        output: { columns: ['Status'], rows: [['Privileges granted.']] }
    },
    {
        id: 21,
        type: 'dcl',
        title: 'سحب الصلاحيات (REVOKE)',
        shortDesc: 'حرمان المستخدم من صلاحية معينة.',
        query: "REVOKE INSERT ON school_db.* FROM 'username'@'localhost';",
        description: 'يمنع المستخدم من القدرة على إدخال أية بيانات جديدة (إلغاء صلاحية INSERT).',
        breakdown: [
            { code: 'REVOKE INSERT', desc: 'أمر سحب وإلغاء الصلاحية المحددة.' },
            { code: "FROM 'username'@'localhost'", desc: 'تحديد المستخدم المراد سحب الصلاحيات منه.' }
        ],
        output: { columns: ['Status'], rows: [['Privileges revoked.']] }
    },

    // 6. لغة التحكم بالمعاملات (TCL)
    {
        id: 22,
        type: 'tcl',
        title: 'بدء المعاملة (START TRANSACTION)',
        shortDesc: 'بدء كتلة من العمليات الآمنة.',
        query: "START TRANSACTION; -- أو BEGIN",
        description: 'يُعلم قاعدة البيانات أن الأوامر القادمة يجب أن تعامل كعملية واحدة (إما أن تنجح معاً أو تُلغى معاً)، مفيد في العمليات المالية كالتحويلات البنكية.',
        breakdown: [
            { code: 'START TRANSACTION', desc: 'توقيف الحفظ التلقائي وبدء تسجيل سلسلة من الأوامر للتأكد من سلامتها لاحقاً.' }
        ],
        output: { columns: ['Status'], rows: [['Transaction started.']] }
    },
    {
        id: 23,
        type: 'tcl',
        title: 'حفظ التغييرات (COMMIT)',
        shortDesc: 'اعتماد سلسلة العمليات نهائياً.',
        query: "COMMIT;",
        description: 'يأمر قاعدة البيانات بتطبيق وحفظ كافة التغييرات التي تمت منذ بداية المعاملة (START TRANSACTION) بشكل دائم ونهائي.',
        breakdown: [
            { code: 'COMMIT', desc: 'تأكيد الحفظ واعتماد البيانات على القرص.' }
        ],
        output: { columns: ['Status'], rows: [['Transaction committed successfully.']] }
    },
    {
        id: 24,
        type: 'tcl',
        title: 'التراجع (ROLLBACK)',
        shortDesc: 'إلغاء التغييرات بسبب خطأ.',
        query: "ROLLBACK;",
        description: 'في حال حدوث خطأ برمجي أو فشل عملية، يتم التراجع عن جميع الأوامر التي نُفذت منذ بدء المعاملة لضمان عدم وجود بيانات منقوصة.',
        breakdown: [
            { code: 'ROLLBACK', desc: 'إرجاع قاعدة البيانات لحالتها قبل بدء الـ Transaction.' }
        ],
        output: { columns: ['Status'], rows: [['Transaction rolled back. Changes undone.']] }
    },

    // 7. استعلامات مساعدة (Utility)
    {
        id: 25,
        type: 'utility',
        title: 'عرض قواعد البيانات',
        shortDesc: 'يسرد جميع القواعد المتاحة بالسيرفر.',
        query: "SHOW DATABASES;",
        description: 'استعلام استكشافي يُظهر لك قائمة بجميع قواعد البيانات الموجودة في خادم SQL الحالي.',
        breakdown: [
            { code: 'SHOW DATABASES', desc: 'يعرض قائمة بأسماء القواعد الموجودة للتحقق منها.' }
        ],
        output: { columns: ['Database'], rows: [['information_schema'], ['school_db'], ['mysql'], ['performance_schema']] }
    },
    {
        id: 26,
        type: 'utility',
        title: 'اختيار قاعدة البيانات (USE)',
        shortDesc: 'تحديد القاعدة التي ستعمل عليها.',
        query: "USE school_db;",
        description: 'يخبر النظام أن الاستعلامات القادمة جميعها موجهة إلى قاعدة بيانات المدرسة (school_db).',
        breakdown: [
            { code: 'USE', desc: 'يحدد بيئة العمل الحالية ليتم توجيه الأوامر إليها.' }
        ],
        output: { columns: ['Status'], rows: [['Database changed to school_db.']] }
    },
    {
        id: 27,
        type: 'utility',
        title: 'عرض جداول القاعدة',
        shortDesc: 'سرد الجداول داخل القاعدة المحددة.',
        query: "SHOW TABLES;",
        description: 'يعرض أسماء جميع الجداول التي قمت بإنشائها داخل قاعدة البيانات المحددة حالياً.',
        breakdown: [
            { code: 'SHOW TABLES', desc: 'يُظهر قائمة بالجداول.' }
        ],
        output: { columns: ['Tables_in_school_db'], rows: [['classes'], ['students'], ['teachers'], ['departments']] }
    },
    {
        id: 28,
        type: 'utility',
        title: 'عرض هيكل الجدول (DESCRIBE)',
        shortDesc: 'رؤية أعمدة وأنواع بيانات الجدول.',
        query: "DESCRIBE students; -- أو DESC students",
        description: 'أداة رائعة لفحص هيكل أي جدول ورؤية أسماء أعمدته، وأنواع البيانات، والمفاتيح الأساسية، وما إذا كان يقبل القيّم الفارغة (NULL).',
        breakdown: [
            { code: 'DESCRIBE students', desc: 'يطلب تفاصيل هيكل جدول الطلاب (students).' }
        ],
        output: { 
            columns: ['Field', 'Type', 'Null', 'Key', 'Default', 'Extra'], 
            rows: [
                ['stud_id', 'int', 'NO', 'PRI', 'NULL', 'auto_increment'], 
                ['first_name', 'varchar(50)', 'NO', '', 'NULL', ''], 
                ['email', 'varchar(100)', 'YES', 'UNI', 'NULL', '']
            ] 
        }
    }
];

// State variables
let currentQuery = null;

// DOM Elements
const queryListEl = document.getElementById('queryList');
const searchInput = document.getElementById('searchInput');
const sqlCodeEl = document.getElementById('sqlCode');
const runBtn = document.getElementById('runBtn');
const tabBtns = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');

// Explanation Elements
const queryTitleEl = document.getElementById('queryTitle');
const queryDescEl = document.getElementById('queryDescription');
const breakdownEl = document.getElementById('queryBreakdown');

// Output Elements
const tableContainerEl = document.getElementById('tableContainer');

// Initialization
function init() {
    renderQueryList(queryDatabase);
    
    // Event Listeners
    searchInput.addEventListener('input', handleSearch);
    runBtn.addEventListener('click', handleRunQuery);
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => switchTab(btn.dataset.target));
    });
}

// Render the list of queries in the sidebar
function renderQueryList(queries) {
    queryListEl.innerHTML = '';
    
    if(queries.length === 0) {
        queryListEl.innerHTML = '<div style="text-align:center; padding: 2rem; color: var(--text-muted)">لا توجد نتائج</div>';
        return;
    }
    
    queries.forEach(q => {
        const item = document.createElement('div');
        item.className = 'query-item';
        item.dataset.id = q.id;
        
        let tagClass = q.type.toLowerCase();
        
        item.innerHTML = `
            <h4>
                ${q.title}
                <span class="tag ${tagClass}">${q.type.toUpperCase()}</span>
            </h4>
            <p>${q.shortDesc}</p>
        `;
        
        item.addEventListener('click', () => selectQuery(q.id));
        queryListEl.appendChild(item);
    });
}

// Handle search filtering
function handleSearch(e) {
    const term = e.target.value.toLowerCase();
    const filtered = queryDatabase.filter(q => 
        q.title.toLowerCase().includes(term) || 
        q.shortDesc.toLowerCase().includes(term) ||
        q.type.toLowerCase().includes(term)
    );
    renderQueryList(filtered);
}

// Select a query from the list
function selectQuery(id) {
    // Update active state in sidebar
    document.querySelectorAll('.query-item').forEach(el => el.classList.remove('active'));
    document.querySelector(`.query-item[data-id="${id}"]`).classList.add('active');
    
    // Get query data
    currentQuery = queryDatabase.find(q => q.id === id);
    
    // Display code with syntax highlighting
    sqlCodeEl.innerHTML = highlightSQL(currentQuery.query);
    
    // Reset tabs state to empty
    resetTabs();
}

// Simple SQL Syntax Highlighter
function highlightSQL(code) {
    const keywords = ['SELECT', 'FROM', 'WHERE', 'INSERT', 'INTO', 'VALUES', 'UPDATE', 'SET', 'DELETE', 'INNER', 'JOIN', 'ON', 'GROUP', 'BY', 'ORDER', 'AS'];
    const functions = ['COUNT', 'SUM', 'AVG', 'MAX', 'MIN'];
    
    let highlighted = code;
    
    // Highlight strings (very basic)
    highlighted = highlighted.replace(/'([^']*)'/g, "<span class='string'>'$1'</span>");
    
    // Highlight Keywords
    keywords.forEach(kw => {
        const regex = new RegExp(`\\b${kw}\\b`, 'gi');
        highlighted = highlighted.replace(regex, `<span class='keyword'>${kw}</span>`);
    });
    
    // Highlight Functions
    functions.forEach(fn => {
        const regex = new RegExp(`\\b${fn}\\b`, 'gi');
        highlighted = highlighted.replace(regex, `<span class='function'>${fn}</span>`);
    });
    
    // Highlight Comments
    highlighted = highlighted.replace(/(--.*)/g, "<span class='comment'>$1</span>");
    
    return highlighted;
}

// Reset Results/Explanation area before running
function resetTabs() {
    queryTitleEl.textContent = 'عنوان الاستعلام';
    queryDescEl.textContent = 'وصف عام لما يفعله هذا الاستعلام.';
    
    breakdownEl.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-magic"></i>
            <p>اضغط على "تشغيل" لرؤية شرح مفصل لكل جزء من الاستعلام</p>
        </div>
    `;
    
    tableContainerEl.innerHTML = `
        <div class="empty-state">
            <i class="fas fa-table"></i>
            <p>اضغط على "تشغيل" لرؤية البيانات الناتجة</p>
        </div>
    `;
    
    switchTab('explanationTab');
}

// Switch between Explanation and Output tabs
function switchTab(targetId) {
    // Update buttons
    tabBtns.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-target="${targetId}"]`).classList.add('active');
    
    // Update content
    tabContents.forEach(content => content.classList.remove('active'));
    document.getElementById(targetId).classList.add('active');
}

// Run the query and populate explanation & output
function handleRunQuery() {
    if(!currentQuery) {
        alert('الرجاء اختيار استعلام من القائمة الجانبية أولاً.');
        return;
    }
    
    // Add simple animation effect to button
    runBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري التشغيل...';
    
    setTimeout(() => {
        runBtn.innerHTML = '<i class="fas fa-play"></i> تشغيل (Run)';
        
        // 1. Populate Explanation
        queryTitleEl.textContent = currentQuery.title;
        queryDescEl.textContent = currentQuery.description;
        
        let breakdownHTML = '';
        currentQuery.breakdown.forEach(item => {
            breakdownHTML += `
                <div class="breakdown-item">
                    <div class="part-code">${item.code}</div>
                    <div class="part-desc">${item.desc}</div>
                </div>
            `;
        });
        breakdownEl.innerHTML = breakdownHTML;
        
        // 2. Populate Output Table
        let tableHTML = '<table><thead><tr>';
        currentQuery.output.columns.forEach(col => {
            tableHTML += `<th>${col}</th>`;
        });
        tableHTML += '</tr></thead><tbody>';
        
        currentQuery.output.rows.forEach(row => {
            tableHTML += '<tr>';
            row.forEach(cell => {
                tableHTML += `<td>${cell}</td>`;
            });
            tableHTML += '</tr>';
        });
        tableHTML += '</tbody></table>';
        
        tableContainerEl.innerHTML = tableHTML;
        
        // Switch to Output Tab automatically after running
        switchTab('outputTab');
        
    }, 600); // Fake delay for realism
}

// Run app
document.addEventListener('DOMContentLoaded', init);
