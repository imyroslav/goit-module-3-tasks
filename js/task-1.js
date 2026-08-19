

function logItems(items) {
    for ( let index = 0; index < items.length; index++) {
        console.table(`${index + 1} - ${items[index]}`)
    }
}



logItems(['Mango', 'Poly', 'Ajax'])
logItems(['🍎', '🍇', '🍑', '🍌', '🍋']);
