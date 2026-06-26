var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { customElement, html } from '@umbraco-cms/backoffice/external/lit';
import { UmbLitElement } from '@umbraco-cms/backoffice/lit-element';
import '@umbraco-cms/backoffice/auth';
let UmbAppAuthElement = class UmbAppAuthElement extends UmbLitElement {
    render() {
        return html `<umb-auth-view></umb-auth-view>`;
    }
};
UmbAppAuthElement = __decorate([
    customElement('umb-app-auth')
], UmbAppAuthElement);
export { UmbAppAuthElement };
export default UmbAppAuthElement;
