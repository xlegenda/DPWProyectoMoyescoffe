document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registerForm");

    if (!form) {
        throw new Error("No se encontró el formulario de reservación.");
    }

    const controls = Array.from(form.querySelectorAll("input, select, textarea"));
    const status = document.getElementById("mensaje");
    if (!status) {
        throw new Error("No se encontró el área de mensajes del formulario.");
    }

    controls.forEach(function(control){
    control.addEventListener("input", function(){
        const field = control.closest(".campo");
        field.classList.remove("error");
        const error = field.querySelector(".errorList");
        if(error){
        error.remove();
        }
        control.removeAttribute("aria-invalid");
        control.removeAttribute("aria-describedby");

    });

});

    form.addEventListener("submit", function (event) {
        event.preventDefault();
        let firstInvalidControl = null;

        controls.forEach(function (control) {
            const field = control.closest(".campo");
            if (!field) {
                throw new Error("Cada control del formulario debe estar dentro de .campo.");
            }

            const errorId = control.id + "-error";
            const oldError = field.querySelector(".errorList");
            if (oldError) {
                oldError.remove();
            }
            field.classList.remove("error");
            control.removeAttribute("aria-invalid");
            control.removeAttribute("aria-describedby");

            const errors = [];
            if (control.required && control.value.trim() === "") {
                errors.push("Este campo es obligatorio.");
            } else if (control.validity.typeMismatch) {
                errors.push("Ingresa un correo electrónico válido.");
            } else if (control.validity.badInput) {
                errors.push("Ingresa un valor válido.");
            } else if (control.validity.patternMismatch) {
                errors.push(control.dataset.error || "El formato ingresado no es válido.");
            } else if (control.validity.rangeUnderflow) {
                errors.push("El valor está por debajo del mínimo permitido.");
            } else if (control.validity.rangeOverflow) {
                errors.push("El valor supera el máximo permitido.");
            } else if (control.validity.stepMismatch || !control.validity.valid) {
                errors.push("Revisa el valor ingresado.");
            }

            if (errors.length) {
                const errorMessage = document.createElement("p");
                errorMessage.id = errorId;
                errorMessage.className = "errorList";
                errorMessage.setAttribute("role", "alert");
                errorMessage.textContent = errors.join(" ");
                field.appendChild(errorMessage);
                field.classList.add("error");
                control.setAttribute("aria-invalid", "true");
                control.setAttribute("aria-describedby", errorId);

                if (!firstInvalidControl) {
                    firstInvalidControl = control;
                }
            }
        });

        status.classList.remove("exito");
        status.textContent = "";

        if (firstInvalidControl) {
            firstInvalidControl.focus();
            return;
        }

        status.classList.add("exito");
        status.textContent = "¡Gracias por tu reservación, te esperamos!";
        
    });

    
});
