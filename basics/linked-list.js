"use strict";
class ListNode {
    value;
    next;
    constructor(value) {
        this.value = value;
    }
}
class LinkedList {
    root;
    tail;
    length = 0;
    add(value) {
        const node = new ListNode(value);
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node;
        }
        else {
            //using tail to add new node to the end of the list
            this.tail.next = node;
            this.tail = node;
            // let current = this.root;
            // while (current.next){
            //     current = current.next
        }
        this.length++;
    }
    getNumberOfElements() {
        return this.length;
    }
    print() {
        let current = this.root;
        while (current) {
            console.log(current.value);
            current = current.next;
        }
    }
}
const numberList = new LinkedList();
numberList.add(1);
numberList.add(2);
console.log(numberList.getNumberOfElements());
numberList.print();
const nameList = new LinkedList();
