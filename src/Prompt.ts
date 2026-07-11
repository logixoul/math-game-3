export class Prompt {
    num1: number;
    num2: number;
    expectedAnswer: number;
    constructor(num1: number, num2: number) {
        this.num1 = num1;
        this.num2 = num2;
        this.expectedAnswer = num1 * num2;
    }

    uiString(): string {
        return `${this.num1} x ${this.num2} = `;
    }
}
