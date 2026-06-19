class Validator {
  validateUsername(username) {
    if (typeof username !== 'string') {
      throw new Error('Username must be a string');
    }

    const validCharsRegex = /^[a-zA-Z0-9_-]+$/;
    if (!validCharsRegex.test(username)) {
      return false;
    }

    if (/^[-_\d]/.test(username) || /[-_\d]$/.test(username)) {
      return false;
    }

    const hasMoreThanThreeDigitsInRow = /\d{4,}/;
    if (hasMoreThanThreeDigitsInRow.test(username)) {
      return false;
    }

    return true;
  }
}

module.exports = Validator;
