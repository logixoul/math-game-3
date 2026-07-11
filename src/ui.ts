import mitt from 'mitt';
import { Prompt } from './Prompt';

export type ResponseToUser = 'correct' | 'incorrect' | 'not-a-number';

function $(selector: string): HTMLElement | null {
    return document.querySelector(selector);
}

export const elements = {
    loginScreen: $('#login-screen') as HTMLElement,
    gameScreen: $('#game-screen') as HTMLElement,
    log: $('#log') as HTMLElement,
    scoreDisplay: $('#score-display') as HTMLElement,
    answerInput: $('#answer-input') as HTMLInputElement,
    submitBtn: $('#submit-btn') as HTMLButtonElement,
    logRowTemplate: $('#log-row-template') as HTMLTemplateElement
};

type Events = {
    answerGiven: { answer: string };
};

class PromptElement extends HTMLElement {
    public prompt: Prompt;
    public elements: {
        prompt: HTMLElement;
        answer: HTMLElement;
    };

    constructor(prompt: Prompt) {
        super();
        this.prompt = prompt;
        const templateInstance = elements.logRowTemplate.content.cloneNode(true) as DocumentFragment;
        this.elements = {
            prompt: templateInstance.querySelector('.prompt') as HTMLElement,
            answer: templateInstance.querySelector('.answer') as HTMLElement
        };
        this.elements.prompt.textContent = prompt.uiString();
        this.appendChild(templateInstance);
    }
}
customElements.define('prompt-element', PromptElement);

let currentPromptEl: PromptElement | null = null;

export const events = mitt<Events>();

export function pushPrompt(prompt: Prompt) {
    const promptElement = new PromptElement(prompt);
    elements.log.appendChild(promptElement);
    currentPromptEl = promptElement;
}

export function getCurrentPromptElement(): PromptElement | null {
    return currentPromptEl;
}

export function respondToUser(response: ResponseToUser) {
    if (currentPromptEl === null)
        throw new Error("Bug.");

    currentPromptEl.elements.answer.textContent = {
        'correct': "Правилно!",
        'incorrect': "Грешно!",
        'not-a-number': "Моля, въведете число."
    }[response];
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
