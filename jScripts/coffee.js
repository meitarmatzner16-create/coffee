// משתנים לשמירת הבחירות, מוגדרים בlet כי הם משנים את ערכם במהלך הקוד
let coffee = null;
let coffeeText = null;
let milk = null;
let milkText = null;
let sugar = null;
let sugarText = null;
let toppings = {};



// פונקציה לבחירת קפה
function selectCoffee(type, text) {
    coffee = type;
    coffeeText = text;
    updateImages();
    validateFormEnableButton();
}

// פונקציה לבחירת חלב
function selectMilk(type, text) {
    milk = type;
    milkText = text;
    validateFormEnableButton();
}

// פונקציה לבחירת סוכר
function selectSugar(amount, text) {
    sugar = amount;
    sugarText = text;
    updateImages();
    validateFormEnableButton();
}

// פונקציה לבחירת תוספות, אם הצקבוקס של התוספת נלחץ - אז יוצרים את זוג הערכים במילון. הזוג מורכב משם התוספת באנגלית כמפתח והערך שלו הוא שם התוספת בעברית
function toggleTopping(id, name, text) {
    let checkbox = document.getElementById(id);
    if (checkbox.checked) {
        toppings[name] = text;
    } else {
        delete toppings[name];
    }
    updateImages();
}

// פונקציה לעדכון התמונות: מתחילה בלהסתיר את כולן, ולהראות תמונה לפי קבוצת הבחירה (בסיס/סוכר/תוספות), לא מתייחסת לקבוצת בחירה חלב כי זה לא משפיע על התמונה 
function updateImages() {
    // הסתרת כל התמונות
    hideAllImages();

    // אם לא נבחר קפה, לא להציג כלום כי זהו הבסיס של התמונות,בלעדיו אין ערך לתמונות ההמשך
    if (coffee == null) return;

    // קביעת סוג הבסיס
    let base = getBase(coffee);

    // הצגת תמונת הבסיס
    showImage('base-' + base);

    // הצגת תמונת הסוכר
    if (sugar != null && sugar !== '0') {
        showImage('sugar-' + base + '-' + sugar);
    }

    // הצגת תמונות התוספות
    for (let topping in toppings) {
        showImage('topping-' + base + '-' + topping);
    }
}

// פונקציה להסתרת כל התמונות, מקבלת את כל התמונות לפי הסלקטור ומחזירה אותן כרשימה. אנחנו עוברים  על הרשימה הזו בלולאה ומגדירים שבכל מקום ברשימה של תמונה- התמונה תהיה בשקיפות 0
function hideAllImages() {
    let images = document.querySelectorAll('.image-stack img');
    for (let i = 0; i < images.length; i++) {
        images[i].style.opacity = '0';
    }
}

// פונקציה שמקבלת את הid של התמונות שהגדרנו בתוך הhtml ומשנה את השקיפות שלה ל100% ,  כלומר מדליקה את השכבה
function showImage(id) {
    let image_to_show = document.getElementById(id);
    if (image_to_show != null && image_to_show instanceof HTMLImageElement) {
        image_to_show.style.opacity = '1';
    }
}

// פונקציה שמקבלת סוג קפה ומחזירה את המחרוזת של הסוג בהתאמה, עבור בחירה של אחד מתמונות הבסיס
function getBase(coffeeType) {
    if (coffeeType === 'espresso' || coffeeType === 'americano') {
        return 'espresso';
    } else {
        return 'milk';
    }
}

// מטרת הפונקציה לבדוק את תקינות השדות בטופס, ולבדוק שכל קבוצת כפתורי הרדיו נלחצה, ואז היא מאפשרת את שליחת הטופס ע״י העברת מצב הכפתור לקליקבילי. החלטנו שקבוצת התוספות לא תהיה חייבת בבחירה על מנת לשלוח את הטופס. אבל בחירת בסיס הקפה, חלב, וסוכר חייבים להיות בחורים.
function validateFormEnableButton() {
    let memberId = document.getElementById('memberId').value;
    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;

    // בדיקת תקינות השדות ומילוי הכפתורים
    let isValid =
        memberId.length === 9 && isNaN(memberId) === false &&
        firstName.length >= 2 &&
        lastName.length >= 2 &&
        coffee !== null &&
        milk !== null &&
        sugar !== null;
// במידה וקיבלנו true אנחנו נעשה false לdisabled
    let button = document.getElementById('brewButton');
    if (isValid === true) {
        button.disabled = false;
        button.style.opacity = '1';
        // אחרת, אם התנאים החזירו false, הכפתור יהיה disabled
    } else {
        button.disabled = true;
        button.style.opacity = '0.5';
    }
}

// פונקציה להצגת סיכום ההזמנה
function showSummary() {
    let memberId = document.getElementById('memberId').value;
    let firstName = document.getElementById('firstName').value;
    let lastName = document.getElementById('lastName').value;
    
// שרשור פרטי המשתמש ובחירות המשתמש
    let summary = '';
    summary += '<p><strong>מספר חבר מועדון:</strong> ' + memberId + '</p>';
    summary += '<p><strong>שם:</strong> ' + firstName + ' ' + lastName + '</p>';
    summary += '<p><strong>סוג קפה:</strong> ' + coffeeText + '</p>';
    summary += '<p><strong>סוג חלב:</strong> ' + milkText + '</p>';
    summary += '<p><strong>כמות סוכר:</strong> ' + sugarText + '</p>';

    // הוספת תוספות אם יש
    // מגדירים  משתנה חדש  שהוא מערך ריק,  עוברים על כל המילון של התוספות  ומכניסים למערך את התוספת
    let toppingsList = [];
    for (let topping in toppings) {
        toppingsList.push(toppings[topping]);
    }
    //אם אורך המערך החדש  גדול מ-0, משרשרים למחרוזת של הסיכום הזמנה  את  התוספת שעכשיו תוצג כמחרוזת באמצעות .join
    if (toppingsList.length > 0) {
        summary += '<p><strong>תוספות:</strong> ' + toppingsList.join(', ') + '</p>';
    }

    document.getElementById('orderSummary').innerHTML = summary;
    // הפעלת האובררליי 
    document.getElementById('overlay').classList.add('show');
}

// פונקציה לסגירת חלון הסיכום
function closeOverlay() {
    document.getElementById('overlay').classList.remove('show');

    // איפוס הטופס
    document.getElementById('coffeeForm').reset();
    coffee = null;
    coffeeText = null;
    milk = null;
    milkText = null;
    sugar = null;
    sugarText = null;
    toppings = {};
    // מנקים את התמונות
    updateImages();
    validateFormEnableButton();
}
