def validateInput(data, key, expectedType, allowEmpty=True, onlyAlphabet=False,unwantedChars=None, valueRange=None, minLength=None, maxLength=None):
    """
    Validates an input key from the data dictionary.
    
    :param data: The dictionary containing the input data.
    :param key: The key to validate in the dictionary.
    :param expectedType: The expected type of the input value (e.g., str, int).
    :param allowEmpty: Whether an empty value is allowed (applies only to strings).
    :param onlyAlphabet: Whether the value should only contain alphabetic characters (applies only to strings).
    :param unwantedChars: A list of characters that are not allowed in the value (applies only to strings).
    :param minLength: The minimum length of the value (applies only to strings).
    :param maxLength: The maximum length of the value (applies only to strings).
    :param valueRange: A tuple specifying a valid range [min, max] for integer values.
    :return: The validated value (converted if applicable).
    :raises KeyError: If the key is not present in the data.
    :raises TypeError: If the value is not of the expected type.
    :raises ValueError: If the value is invalid (e.g., out of range, empty).
    """
    value = data.get(key, None)
    
    if value is None:
        raise KeyError(f"{key} not provided")

    if expectedType == str:
        if not isinstance(value, str):
            raise TypeError(f"{key} must be a string")
        if not allowEmpty and value == "":
            raise ValueError(f"{key} must not be empty")
        if onlyAlphabet:
            if not value.isalpha():
                raise ValueError(f"{key} must only contain alphabetic characters")
        if minLength is not None and len(value) < minLength:
            raise ValueError(f"{key} must be at least {minLength} characters long")
        if maxLength is not None and len(value) > maxLength:
            raise ValueError(f"{key} must be at most {maxLength} characters long")
        if unwantedChars:
            for char in unwantedChars:
                if char in value:
                    raise ValueError(f"{key} must not contain {char}")
    elif expectedType == int:
        if not (isinstance(value, int) or (isinstance(value, str) and value.isdigit())):
            raise TypeError(f"{key} must be either an integer or a string with only integer value")
        value = int(value)
        if valueRange and not (valueRange[0] <= value <= valueRange[1]):
            raise ValueError(f"{key} must be between {valueRange[0]} and {valueRange[1]}")
    else:
        raise TypeError(f"Unsupported type for validation: only str and int are supported, not the input {expectedType}")

    return value