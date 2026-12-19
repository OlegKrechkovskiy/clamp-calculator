'use client';
import propTypes from 'prop-types';
import styles from './Fields.module.scss';

const Fields = ({ fields, unitOfMeasurement }) => {
  const handleChange = (field, event) => {
    const value = event.target.value;
    if (value === '') return;
    field.setFunc(Number(value));
  };

  const handleDecrement = (field) => {
    const min = field.id === 'pxRem' ? 1 : 0;
    field.setFunc(Math.max(min, field.func - 1));
  };

  const handleIncrement = (field) => {
    field.setFunc(field.func + 1);
  };

  return (
    <>
      {fields.map((field, index) => {
        const isDisabled =
          field.id === 'pxRem' && (unitOfMeasurement === 'px' || unitOfMeasurement === '%');

        return (
          <div className={styles['block__item']} key={index}>
            <label
              className={`${styles['block__title']} not_allocated`}
              htmlFor={field.id}
            >
              {field.title}
            </label>
            <div
              className={`${styles['block__quantity']} not_allocated`}
              {...isDisabled && { disabled: true }}
            >
              <button
                type="button"
                className={styles['block__quantity-button']}
                aria-label={`Decrease ${field.title}`}
                onClick={() => handleDecrement(field)}
              >
                −
              </button>
              <input
                id={field.id}
                value={field.func}
                className={styles['block__input']}
                name={field.id}
                type="number"
                aria-valuenow={field.func}
                aria-valuemin={field.id === 'pxRem' ? 1 : 0}
                onChange={(event) => handleChange(field, event)}
              />
              <button
                type="button"
                className={styles['block__quantity-button']}
                aria-label={`Increase ${field.title}`}
                onClick={() => handleIncrement(field)}
              >
                +
              </button>
            </div>
          </div>
        );
      })}
    </>
  );
};

Fields.propTypes = {
  fields: propTypes.array,
  unitOfMeasurement: propTypes.string
};

export default Fields;