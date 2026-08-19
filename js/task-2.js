
function printInfo(name, phone) {
    const arrName = name.split(",");
    const arrPhone = phone.split(",")

    console.log(arrName);
    console.log(arrPhone);

    for (let index = 0; index < arrName.length; index++) {
         
        console.log(`${arrName[index]} - ${arrPhone[index]}`)

    }
}





printInfo(
  'Jacob,William,Solomon,Artemis',
  '89001234567,89001112233,890055566377,890055566300',
);