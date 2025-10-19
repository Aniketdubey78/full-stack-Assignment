function createcounter() {
    let count = 0;
    function increment() {
        count++;
        return count;
    }
    function decrement() {
        count--;
        return count;
    }
    function getcount() {
        return count
    }
    return {
        increment,
        decrement,
        getcount
    }
}
const counter = createcounter();
// console.log(counter.increment());
// console.log(counter.decrement());
// console.log(counter.getcount());
