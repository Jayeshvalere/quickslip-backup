export const validatePassword = (pass: string) => {
    if (pass == '' || pass == undefined || pass == null || pass.length < 1) {
      return {
        status: false,
        message: 'Please enter a password.',
      };
    }
    if (pass.length < 8) {
      return {
        status: false,
        message: ' Password length must be 8 digits',
      };
    }
    const reUpper = /^(?=.*[A-Z])/;
    if (!reUpper.test(pass)) {
      return {
        status: false,
        message: 'Password contains at least 1 uppercase',
      };
    }
    const reLower = /^(?=.*[a-z])/;
    if (!reLower.test(pass)) {
      return {
        status: false,
        message: 'Password contains at least 1 lowercase',
      };
    }
    const reDigit = /^(?=.*[0-9])/;
    if (!reDigit.test(pass)) {
      return {
        status: false,
        message: 'Password contains at least 1 numeric.',
      };
    }
    const reSpecial = /^(?=.*[!@#$%^&*()_\-+={}[\]|\\:;"'<>,.?/~`])/;
  if (!reSpecial.test(pass)) {
    return {
      status: false,
      message: 'Password at least 1 special character',
    };
  }
    return {status: true};
  
};
