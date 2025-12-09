export class Entity {
    constructor(name = 'Entity') {
        this.id = Math.random().toString(36).substr(2, 9);
        this.name = name;
        this.components = new Map();
    }
    
    addComponent(component) {
        const name = component.constructor.name;
        this.components.set(name, component);
        return this;
    }
    
    getComponent(type) {
        return this.components.get(type.name);
    }
}
