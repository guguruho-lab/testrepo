const getTotalPrice = (price, quantity) => price * quantity;

const addTax = total => total * 1.1;

const total = getTotalPrice(1000, 2); // → 2000

console.log(`税抜金額は${total}円です`);

const taxedTotal = addTax(total);     // → 2200

console.log(`税込金額は${taxedTotal}円です`);


//関数1：getTotalPrice
    //引数は price（価格）と quantity（個数）
    //price * quantity を計算して返す

//関数2：addTax//
    //引数は total（数値の金額）//