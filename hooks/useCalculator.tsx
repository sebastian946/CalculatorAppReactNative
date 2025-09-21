import { useEffect, useRef, useState } from "react";

enum Operator {
  add = "+",
  subtract = "-",
  multiply = "x",
  divide = "div",
}
export const useCalculator = () => {
  const [formula, setFormula] = useState("");
  const [number, setNumber] = useState("0");
  const [prevNumber, setPrevNumber] = useState("0");
  const lasOperation = useRef<Operator>();

  useEffect(() => {
    if (lasOperation.current) {
      const firstFormulaPart = formula.split(" ").at(0);
      setFormula(`${firstFormulaPart} ${lasOperation.current} ${number}`);
    } else {
      setFormula(number);
    }
  }, [number]);

  useEffect(() => {
    const subResult = calculateSubResult();
    setPrevNumber(`${subResult}`);
  }, [formula]);
  const clean = () => {
    setNumber("0");
    setPrevNumber("0");
    setFormula("0");
    lasOperation.current = undefined;
  };

  const toggleSign = () => {
    if (number.includes("-")) {
      return setNumber(number.replace("-", ""));
    }
    setNumber("-" + number);
  };

  const setLastNumber = () => {
    calculateResult();
    if (number.endsWith(".")) {
      setPrevNumber(number.slice(0, -1));
    }

    setPrevNumber(number);
    setNumber("0");
  };

  const divideOperation = () => {
    setLastNumber();
    lasOperation.current = Operator.divide;
  };
  const multiplyOperation = () => {
    setLastNumber();
    lasOperation.current = Operator.multiply;
  };
  const subtractOperation = () => {
    setLastNumber();
    lasOperation.current = Operator.subtract;
  };
  const addOperation = () => {
    setLastNumber();
    lasOperation.current = Operator.add;
  };

  const calculateSubResult = () => {
    const [firstValue, operation, sencondValue] = formula.split(" ");
    const num1 = Number(firstValue);
    const num2 = Number(sencondValue);
    if (isNaN(num2)) return num1;

    switch (operation) {
      case Operator.add:
        return num1 + num2;
      case Operator.subtract:
        return num1 - num2;
      case Operator.multiply:
        return num1 * num2;
      case Operator.divide:
        return num1 / num2;

      default:
        throw new Error(`Operation ${operation} not implemented`);
    }
  };
  const calculateResult = () => {
    const results = calculateSubResult();
    setFormula(`${results}`);
    lasOperation.current = undefined;
    setPrevNumber("0");
  };
  const buildNumber = (numberString: string) => {
    if (number.includes(".") && numberString === ".") return;
    if (number.startsWith("0") || number.startsWith("-0")) {
      if (numberString === ".") {
        return setNumber(number + numberString);
      }
      if (numberString === "0" && number.includes(".")) {
        return setNumber(number + numberString);
      }
      if (numberString !== "0" && !number.includes(".")) {
        return setNumber(numberString);
      }
      if (numberString === "0" && !number.includes(".")) {
        return;
      }
    }
    setNumber(number + numberString);
  };

  const deleteLast = () => {
    if (number.length > 0) {
      setNumber(number.slice(0, -1));
    }
    if (number.length === 2 && number.includes("-")) {
      setNumber("0");
    }
  };

  return {
    formula,
    number,
    prevNumber,
    buildNumber,
    clean,
    toggleSign,
    deleteLast,
    divideOperation,
    multiplyOperation,
    subtractOperation,
    addOperation,
    calculateSubResult,
    calculateResult,
  };
};
