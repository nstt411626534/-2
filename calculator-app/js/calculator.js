class Calculator {
    constructor() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = null;
        this.resetScreen = false;
        this.expression = '';
        
        this.displayExpression = document.getElementById('expression');
        this.displayResult = document.getElementById('result');
        this.initEventListeners();
    }
    
    initEventListeners() {
        document.querySelectorAll('.btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const value = e.target.getAttribute('data-value');
                const action = e.target.getAttribute('data-action');
                
                if (value) {
                    this.inputNumber(value);
                } else if (action) {
                    this.handleAction(action);
                }
            });
        });
        
        document.addEventListener('keydown', (e) => {
            this.handleKeydown(e);
        });
    }
    
    inputNumber(num) {
        if (this.resetScreen) {
            this.currentInput = num === '.' ? '0.' : num;
            this.resetScreen = false;
        } else {
            if (num === '.' && this.currentInput.includes('.')) {
                return;
            }
            if (this.currentInput === '0' && num !== '.') {
                this.currentInput = num;
            } else {
                this.currentInput += num;
            }
        }
        this.updateDisplay();
    }
    
    handleAction(action) {
        switch(action) {
            case 'clear':
                this.clear();
                break;
            case 'toggle-sign':
                this.toggleSign();
                break;
            case 'percent':
                this.percent();
                break;
            case 'equals':
                this.calculate();
                break;
        }
    }
    
    inputOperator(op) {
        if (this.operator && !this.resetScreen) {
            this.calculate();
        }
        
        this.previousInput = this.currentInput;
        this.operator = op;
        this.expression = `${this.previousInput} ${this.getOperatorSymbol(op)}`;
        this.resetScreen = true;
        this.updateDisplay();
    }
    
    calculate() {
        if (!this.operator || this.resetScreen) {
            return;
        }
        
        const prev = parseFloat(this.previousInput);
        const current = parseFloat(this.currentInput);
        let result;
        
        switch(this.operator) {
            case '+':
                result = prev + current;
                break;
            case '-':
                result = prev - current;
                break;
            case '*':
                result = prev * current;
                break;
            case '/':
                result = current !== 0 ? prev / current : 'Error';
                break;
        }
        
        this.expression = `${this.previousInput} ${this.getOperatorSymbol(this.operator)} ${this.currentInput} =`;
        this.currentInput = result.toString();
        this.operator = null;
        this.resetScreen = true;
        this.updateDisplay();
    }
    
    clear() {
        this.currentInput = '0';
        this.previousInput = '';
        this.operator = null;
        this.expression = '';
        this.resetScreen = false;
        this.updateDisplay();
    }
    
    toggleSign() {
        this.currentInput = (parseFloat(this.currentInput) * -1).toString();
        this.updateDisplay();
    }
    
    percent() {
        this.currentInput = (parseFloat(this.currentInput) / 100).toString();
        this.updateDisplay();
    }
    
    getOperatorSymbol(op) {
        const symbols = {
            '+': '+',
            '-': '−',
            '*': '×',
            '/': '÷'
        };
        return symbols[op] || op;
    }
    
    updateDisplay() {
        let displayValue = this.currentInput;
        
        if (!isNaN(parseFloat(displayValue))) {
            const num = parseFloat(displayValue);
            if (Number.isInteger(num)) {
                displayValue = num.toString();
            } else {
                displayValue = num.toFixed(8).replace(/\.?0+$/, '');
            }
        }
        
        this.displayExpression.textContent = this.expression;
        this.displayResult.textContent = displayValue;
    }
    
    handleKeydown(e) {
        if (e.key >= '0' && e.key <= '9') {
            this.inputNumber(e.key);
        } else if (e.key === '.') {
            this.inputNumber('.');
        } else if (e.key === '+' || e.key === '-' || e.key === '*' || e.key === '/') {
            this.inputOperator(e.key);
        } else if (e.key === 'Enter' || e.key === '=') {
            e.preventDefault();
            this.calculate();
        } else if (e.key === 'Escape' || e.key === 'c' || e.key === 'C') {
            this.clear();
        } else if (e.key === 'Backspace') {
            this.backspace();
        }
    }
    
    backspace() {
        if (this.currentInput.length > 1) {
            this.currentInput = this.currentInput.slice(0, -1);
        } else {
            this.currentInput = '0';
        }
        this.updateDisplay();
    }
}

const calculator = new Calculator();

document.querySelectorAll('.btn-operator[data-value]').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const value = e.target.getAttribute('data-value');
        calculator.inputOperator(value);
    });
});