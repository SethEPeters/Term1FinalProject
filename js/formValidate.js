
function validate(e) {
	// Hides all error elements on the page
	hideErrors();

	// Determine if the form has errors
	if (formHasErrors()) {
		// Prevents the form from submitting
		e.preventDefault();

		// When using onSubmit="validate()" in markup, returning false would prevent
		// the form from submitting
		return false;
	}

	// When using onSubmit="validate()" in markup, returning true would allow
	// the form to submit
	return true;
}

/*
 * Does all the error checking for the form.
 *
 * return   True if an error was found; False if no errors were found
 */
function formHasErrors() {
    let errorFlag = false;

    let textField = document.getElementById("name");
    if(!formFieldHasInput(textField))
    {
        document.getElementById("name_error").style.display = "block";
        if(!errorFlag)
        {
            textField.focus();
            textField.select();
        }
        // Form has errors
        errorFlag = true;
    }

    let phoneNumberRegexCheck = new RegExp(/^\d{10}$/);
	let phoneNumberValue = document.getElementById("phone_number").value;

	if(!phoneNumberRegexCheck.test(phoneNumberValue))
	{
		document.getElementById("phone_number_format_error").style.display = "block";

		if(!errorFlag)
		{
			document.getElementById("phone_number").focus();
			document.getElementById("phone_number").select();
		}

		//Raise the error flag
		errorFlag = true;
	}

    /*is this the proper check. Or, can it be anything after the period ?*/
    let emailRegExCheck = new RegExp(/^[a-z0-9]+@[a-z0-9]+\.com$/i); // This one will check for LETTERS@LETTERS.com <-- will check for any input in letters but need .com speciffically
	let emailValue = document.getElementById("email").value;		  // Personal Notes: think of it like [x]+ @ [x] . com where spaces break apart what it looks for. [x]+ = any length of word within the range of x
	if(!emailRegExCheck.test(emailValue))
	{
		document.getElementById("email_format_error").style.display = "block";
		if(!errorFlag)
		{
			document.getElementById("email").focus();
			document.getElementById("email").select();
		}
		errorFlag = true;
	}
    // will return false when there are no errors and true when there are errors
	return errorFlag;
}

/*
 * Determines if a text field element has input
 *
 * param   fieldElement A text field input element object
 * return  True if the field contains input; False if nothing entered
 */
function formFieldHasInput(fieldElement) {
	// Check if the text field has a value
	if (fieldElement.value == null || fieldElement.value.trim() == "") {
		// Invalid entry
		return false;
	}

	// Valid entry
	return true;
}

/*
 * Handles the reset event for the form.
 *
 * param e  A reference to the event object
 * return   True allows the reset to happen; False prevents
 *          the browser from resetting the form.
 */
function resetForm(e) {
	// Ensure all error fields are hidden
	hideErrors();

	// Set focus to the first text field on the page
	document.getElementById("name").focus();

	// When using onReset="resetForm()" in markup, returning true will allow
	// the form to reset
	return true;
}

/*
 * Hides all of the error elements.
 */
function hideErrors() {
	// Get an array of error elements
	let nameError = document.getElementById("name_error");
	let phoneError = document.getElementById("phone_number_format_error");
	let emailError = document.getElementById("email_format_error");

	// Hide the error element by setting it's display style to "none"
	nameError.style.display = "none";
	phoneError.style.display = "none";
	emailError.style.display = "none";
}

/*
 * Handles the load event of the document.
 */
function load() {
	// Hide any active errors
	hideErrors();

	// Add event listener for the form submit
	document.getElementById("contact-form").addEventListener("submit", validate);

	// Add event listener for the form reset
	document.getElementById("contact-form").addEventListener("reset", resetForm);
}
// Add document load event listener
document.addEventListener("DOMContentLoaded", load);
