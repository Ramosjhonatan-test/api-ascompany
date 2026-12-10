var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { AsyncLocalStorage } from 'node:async_hooks';
import { Injectable } from '@nestjs/common';
const almacen = new AsyncLocalStorage();
export const contexto = {
    actual: () => almacen.getStore() ?? {},
    ejecutar: (ctx, fn) => almacen.run(ctx, fn),
};
let ContextoMiddleware = class ContextoMiddleware {
    use(req, _res, next) {
        almacen.run({ ip: req.ip, userAgent: req.get('user-agent')?.slice(0, 255) }, () => next());
    }
};
ContextoMiddleware = __decorate([
    Injectable()
], ContextoMiddleware);
export { ContextoMiddleware };
//# sourceMappingURL=contexto.js.map