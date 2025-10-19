/**
 * Sistema de Validação de Formulário - Versão com País Separado
 * Usando intl-tel-input com separateDialCode: false
 */

// ============================================
// MÓDULO 1: Validadores
// ============================================
const Validators = {
    /**
     * Valida nome completo (mínimo 2 palavras)
     */
    validateFullName(name) {
        const trimmed = name.trim();
        
        if (!trimmed) {
            return { valid: false, message: 'Nome completo é obrigatório' };
        }
        
        const words = trimmed.split(/\s+/).filter(word => word.length > 0);
        
        if (words.length < 2) {
            return { valid: false, message: 'Digite nome e sobrenome' };
        }
        
        const hasShortWord = words.some(word => word.length < 2);
        if (hasShortWord) {
            return { valid: false, message: 'Nome e sobrenome devem ter pelo menos 2 letras' };
        }
        
        const nameRegex = /^[a-zA-ZÀ-ÿ\s]+$/;
        if (!nameRegex.test(trimmed)) {
            return { valid: false, message: 'Use apenas letras no nome' };
        }
        
        return { valid: true, message: '' };
    },

    /**
     * Valida email usando regex robusto
     */
    validateEmail(email) {
        const trimmed = email.trim();
        
        if (!trimmed) {
            return { valid: false, message: 'Email é obrigatório' };
        }
        
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        
        if (!emailRegex.test(trimmed)) {
            return { valid: false, message: 'Digite um email válido' };
        }
        
        if (trimmed.length > 254) {
            return { valid: false, message: 'Email muito longo' };
        }
        
        const parts = trimmed.split('@');
        if (parts[0].length > 64) {
            return { valid: false, message: 'Email inválido' };
        }
        
        return { valid: true, message: '' };
    },

    /**
     * Valida select (não pode estar vazio)
     */
    validateSelect(value) {
        if (!value || value === '') {
            return { valid: false, message: 'Selecione uma opção' };
        }
        return { valid: true, message: '' };
    }
};

// ============================================
// MÓDULO 2: Gerenciador de Formulário
// ============================================
class FormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.fields = {
            nomeCompleto: this.form.querySelector('#nomeCompleto'),
            email: this.form.querySelector('#email'),
            telefone: this.form.querySelector('#telefone'),
            tipoUsuario: this.form.querySelector('#tipoUsuario')
        };
        this.submitBtn = this.form.querySelector('#submitBtn');
        this.submitErrorMessage = this.form.querySelector('#submitErrorMessage');
        this.successMessage = document.getElementById('successMessage');
        this.errors = {};
        this.iti = null;
        
        this.init();
    }

    init() {
        this.initPhoneInput();
        this.attachValidationEvents();
        this.attachSubmitEvent();
    }

    /**
     * Inicializa o intl-tel-input com país SEPARADO
     */
    initPhoneInput() {
        this.iti = window.intlTelInput(this.fields.telefone, {
            initialCountry: 'br',
            preferredCountries: ['br', 'us', 'pt', 'es', 'ar', 'mx'],
            separateDialCode: false, // País separado em campo próprio
            autoPlaceholder: 'aggressive',
            formatOnDisplay: true,
            nationalMode: false, // Mostra o código do país
            utilsScript: 'https://cdn.jsdelivr.net/npm/intl-tel-input@23.0.4/build/js/utils.js',
            customContainer: 'phone-wrapper' // Usa o wrapper personalizado
        });

        // Adiciona evento para validar ao mudar o país
        this.fields.telefone.addEventListener('countrychange', () => {
            this.clearFieldError('telefone');
        });
    }

    /**
     * Valida telefone usando intl-tel-input
     */
    validatePhone() {
        const phoneValue = this.fields.telefone.value.trim();
        
        if (!phoneValue) {
            return { valid: false, message: 'Telefone é obrigatório' };
        }
        
        if (!this.iti.isValidNumber()) {
            const errorCode = this.iti.getValidationError();
            let message = 'Número de telefone inválido';
            
            switch(errorCode) {
                case 1:
                    message = 'Código do país inválido';
                    break;
                case 2:
                    message = 'Número muito curto';
                    break;
                case 3:
                    message = 'Número muito longo';
                    break;
                case 4:
                    message = 'Número de telefone inválido';
                    break;
                case 5:
                    message = 'Número inválido para este país';
                    break;
            }
            
            return { valid: false, message: message };
        }
        
        return { valid: true, message: '' };
    }

    /**
     * Anexa eventos de validação aos campos
     */
    attachValidationEvents() {
        this.fields.nomeCompleto.addEventListener('blur', () => {
            this.validateField('nomeCompleto');
        });

        this.fields.email.addEventListener('blur', () => {
            this.validateField('email');
        });

        this.fields.telefone.addEventListener('blur', () => {
            this.validateField('telefone');
        });

        this.fields.tipoUsuario.addEventListener('change', () => {
            this.validateField('tipoUsuario');
        });

        Object.keys(this.fields).forEach(fieldName => {
            this.fields[fieldName].addEventListener('input', () => {
                this.clearFieldError(fieldName);
                this.submitErrorMessage.textContent = '';
            });
        });
    }

    /**
     * Valida um campo específico
     */
    validateField(fieldName) {
        let result;
        
        switch(fieldName) {
            case 'nomeCompleto':
                result = Validators.validateFullName(this.fields[fieldName].value);
                break;
            case 'email':
                result = Validators.validateEmail(this.fields[fieldName].value);
                break;
            case 'telefone':
                result = this.validatePhone();
                break;
            case 'tipoUsuario':
                result = Validators.validateSelect(this.fields[fieldName].value);
                break;
            default:
                result = { valid: true, message: '' };
        }
        
        if (!result.valid) {
            this.setFieldError(fieldName, result.message);
            this.errors[fieldName] = true;
        } else {
            this.clearFieldError(fieldName);
            delete this.errors[fieldName];
        }
        
        return result.valid;
    }

    /**
     * Define erro em um campo
     */
    setFieldError(fieldName, message) {
        const field = this.fields[fieldName];
        const errorSpan = field.closest('.form-group').querySelector('.error-message');
        
        field.classList.add('error');
        if (errorSpan) {
            errorSpan.textContent = message;
        }
    }

    /**
     * Limpa erro de um campo
     */
    clearFieldError(fieldName) {
        const field = this.fields[fieldName];
        const errorSpan = field.closest('.form-group').querySelector('.error-message');
        
        field.classList.remove('error');
        if (errorSpan) {
            errorSpan.textContent = '';
        }
    }

    /**
     * Valida todos os campos
     */
    validateAllFields() {
        let allValid = true;
        
        Object.keys(this.fields).forEach(fieldName => {
            const isValid = this.validateField(fieldName);
            if (!isValid) {
                allValid = false;
            }
        });
        
        return allValid;
    }

    /**
     * Anexa evento de submit
     */
    attachSubmitEvent() {
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const isValid = this.validateAllFields();
            
            if (!isValid) {
                this.submitErrorMessage.textContent = 'Preencha os campos corretamente';
                
                const firstError = this.form.querySelector('.form-input.error');
                if (firstError) {
                    firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    firstError.focus();
                }
                
                return;
            }
            
            this.submitErrorMessage.textContent = '';
            
            const formData = {
                nomeCompleto: this.fields.nomeCompleto.value.trim(),
                email: this.fields.email.value.trim(),
                telefone: this.iti.getNumber(),
                telefoneFormatado: this.iti.getNumber(window.intlTelInputUtils.numberFormat.INTERNATIONAL),
                codigoPais: this.iti.getSelectedCountryData().dialCode,
                pais: this.iti.getSelectedCountryData().name,
                tipoUsuario: this.fields.tipoUsuario.value
            };
            
            this.submitForm(formData);
        });
    }

    /**
     * Envia o formulário
     */
    submitForm(formData) {
        console.log('📋 Dados do Formulário (País Separado):', formData);
        
        this.submitBtn.disabled = true;
        this.submitBtn.textContent = 'Enviando...';
        
        setTimeout(() => {
            this.showSuccess();
            this.submitBtn.disabled = false;
            this.submitBtn.textContent = 'Enviar Inscrição';
        }, 1500);
    }

    /**
     * Mostra mensagem de sucesso
     */
    showSuccess() {
        this.form.style.display = 'none';
        this.successMessage.classList.add('active');
    }

    /**
     * Reseta o formulário
     */
    resetForm() {
        this.form.reset();
        this.iti.setCountry('br');
        
        Object.keys(this.fields).forEach(fieldName => {
            this.clearFieldError(fieldName);
        });
        
        this.submitErrorMessage.textContent = '';
        this.errors = {};
        
        this.successMessage.classList.remove('active');
        this.form.style.display = 'flex';
        
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    /**
     * Retorna os dados do formulário
     */
    getFormData() {
        return {
            nomeCompleto: this.fields.nomeCompleto.value.trim(),
            email: this.fields.email.value.trim(),
            telefone: this.iti.getNumber(),
            tipoUsuario: this.fields.tipoUsuario.value
        };
    }
}

// ============================================
// INICIALIZAÇÃO
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    window.formValidator = new FormValidator('inscricaoForm');
    
    window.FormValidator = FormValidator;
    window.Validators = Validators;
    
    console.log('✅ Formulário inicializado (País Separado)!');
    console.log('📚 Usando intl-tel-input com separateDialCode: false');
});

