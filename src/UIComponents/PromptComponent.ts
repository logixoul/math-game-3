import { Prompt } from "../Prompt";
import { $ } from '../util';

const elements = {
    logRowTemplate: $('#log-row-template') as HTMLTemplateElement
};

export class PromptComponent extends HTMLElement {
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
customElements.define('prompt-component', PromptComponent);