import mitt from 'mitt';
import { Prompt } from './Prompt';
import { PromptComponent } from './UIComponents/PromptComponent';
import { $ } from './util';

export type ResponseToUser = 'correct' | 'incorrect' | 'not-a-number';

export const elements = {
    loginScreen: $('#login-screen') as HTMLElement,
    gameScreen: $('#game-screen') as HTMLElement,
    log: $('#log') as HTMLElement,
    scoreDisplay: $('#score-display') as HTMLElement,
    answerInput: $('#answer-input') as HTMLInputElement,
    submitBtn: $('#submit-btn') as HTMLButtonElement,
    loginBtn: $('#login-btn') as HTMLButtonElement,
    logoutBtn: $('#logout-btn') as HTMLButtonElement
};

type UiEvents = {
    answerGiven: { answer: string };
    loginBtnClicked: void;
    logoutBtnClicked: void;
};

let currentPromptEl: PromptComponent | null = null;

export const events = mitt<UiEvents>();

export function pushPrompt(prompt: Prompt) {
    const promptElement = new PromptComponent(prompt);
    elements.log.appendChild(promptElement);
    currentPromptEl = promptElement;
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
    elements.answerInput.value = '';
}

elements.answerInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
        handleSubmit();
    }
});

elements.submitBtn?.addEventListener('click', handleSubmit);
elements.loginBtn?.addEventListener('click', () => events.emit('loginBtnClicked'));
elements.logoutBtn?.addEventListener('click', () => events.emit('logoutBtnClicked'));
