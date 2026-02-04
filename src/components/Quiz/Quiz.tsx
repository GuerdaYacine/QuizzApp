import { useState } from "react";
import { Formik, Form } from "formik";
import { Radio } from "components";
import { useGlobalProvider } from "hooks";
import { View } from "types";

interface QuizFormValues {
  answer: string;
}

export const Quiz = () => {
  const { results, onSetUserAnswers, onSetView } = useGlobalProvider();
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const currentQuestion = results[currentQuestionIndex];
  const isLastQuestion = currentQuestionIndex === results.length - 1;

  const initialValues: QuizFormValues = {
    answer: "",
  };

  const handleSubmit = (values: QuizFormValues) => {
    const newAnswers = [...answers, values.answer];
    setAnswers(newAnswers);

    if (isLastQuestion) {
      onSetUserAnswers(newAnswers);
      onSetView(View.Done);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  if (!currentQuestion) {
    return null;
  }

  const radioOptions = currentQuestion.answers.map((answer) => ({
    value: answer,
    label: answer,
  }));

  return (
    <div>
      <h2 className="is-size-5 mb-4">
        Question {currentQuestionIndex + 1} of {results.length}
      </h2>
      <Formik
        key={currentQuestionIndex}
        initialValues={initialValues}
        onSubmit={handleSubmit}
      >
        <Form>
          <div className="field">
            <label className="label">
              <span dangerouslySetInnerHTML={{ __html: currentQuestion.question }} />
            </label>
            <Radio name="answer" options={radioOptions} />
          </div>
          <button type="submit" className="button is-primary mt-4">
            {isLastQuestion ? "Finish" : "Next"}
          </button>
        </Form>
      </Formik>
    </div>
  );
};
