const ExampleEnums = require("../enums/example.enums");

const ExampleController = {
    test: (req, res) => {
        res.json({ message: ExampleEnums.TEST_SUCCESS_MESSAGE });
    }
}

module.exports = ExampleController;