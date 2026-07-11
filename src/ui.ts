import mitt from 'mitt';

export const events = mitt();

function $(selector: string): HTMLElement | null {
    return document.querySelector(selector);
}

class Prompt {
    num1: number;
    num2: number;
    answer: number;
    constructor(num1: number, num2: number) {
        this.num1 = num1;
        this.num2 = num2;
        this.answer = num1 * num2;
    }
}

// in lieu of React-style data binding
class UiData {
    public log: Prompt[] = [];
    public pushPrompt(prompt: Prompt) {
        this.log.push(prompt);
        events.emit('logUpdated', { prompt });
    }
}

const elements = {
    loginScreen: $('#login-screen') as HTMLElement,
    gameScreen: $('#game-screen') as HTMLElement,
    log: $('#log') as HTMLElement,
    scoreDisplay: $('#score-display') as HTMLElement,
    answerInput: $('#answer-input') as HTMLInputElement,
    submitBtn: $('#submit-btn') as HTMLButtonElement,
    logRowTemplate: $('#log-row-template') as HTMLTemplateElement
};

function getLastLogRow(): HTMLElement | null {
    const logRows = elements.log?.children;
    return logRows ? logRows[logRows.length - 1] as HTMLElement : null;
}

function handleSubmit() {
    events.emit('answerGiven', { answer: elements.answerInput.value.trim() });
}

elements.answerInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        handleSubmit();
    }
});

elements.submitBtn?.addEventListener('click', handleSubmit);
console.log("UI module loaded");

export {}; // mark it as a module, so that side effects execute when imported