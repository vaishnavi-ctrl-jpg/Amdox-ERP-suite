class UnauthorisedError extends Error {
    constructor(message) {
        super(message);
        this.statusCode = 401;
    }
}

class BusinessError extends Error {
    constructor(message) {
        super(message);
        this.statusCode = 400;
    }
}

// ✅ ADD THESE

class ConflictError extends Error {
    constructor(message) {
        super(message);
        this.statusCode = 409;
    }
}

class NotFoundError extends Error {
    constructor(message) {
        super(message);
        this.statusCode = 404;
    }
}

// ✅ EXPORT ALL

module.exports = {
    UnauthorisedError,
    BusinessError,
    ConflictError,
    NotFoundError
};