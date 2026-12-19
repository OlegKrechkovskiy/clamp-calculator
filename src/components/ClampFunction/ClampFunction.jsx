'use client';
import { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import Fields from '@/components/Fields/Fields';
import Popup from '@/components/Popup/Popup';
import ResultDisplay from '@/components/ResultDisplay/ResultDisplay';
import SelectUnit from '@/components/SelectUnit/SelectUnit';
import { calculateClamp } from '@/utils/clamp';
import styles from './ClampFunction.module.scss';

const ClampFunction = () => {
  const t = useTranslations();
  const [minWidthPX, setMinWidthPX] = useState(320);
  const [maxWidthPX, setMaxWidthPX] = useState(1920);
  const [minValueSizePX, setMinFontSizePX] = useState(16);
  const [maxValueSizePX, setMaxFontSizePX] = useState(32);
  const [pixelsPerRem, setPixelsPerRem] = useState(1);
  const [pixelsPerRemIsCustom, setPixelsPerRemIsCustom] = useState(false);
  const [unitOfMeasurement, setUnitOfMeasurement] = useState('px');

  const fields = [
    {
      id: 'minWidthPX',
      title: t('minViewportWidth'),
      func: minWidthPX,
      setFunc: setMinWidthPX
    },
    {
      id: 'maxWidthPX',
      title: t('maxViewportWidth'),
      func: maxWidthPX,
      setFunc: setMaxWidthPX
    },
    {
      id: 'minValueSizePX',
      title: t('minValueSize'),
      func: minValueSizePX,
      setFunc: setMinFontSizePX
    },
    {
      id: 'maxValueSizePX',
      title: t('maxValueSize'),
      func: maxValueSizePX,
      setFunc: setMaxFontSizePX
    },
    {
      id: 'pxRem',
      title: t('pixelsPerRem'),
      func: pixelsPerRem,
      setFunc: (value) => {
        setPixelsPerRem(value);
        setPixelsPerRemIsCustom(true);
      }
    }
  ];

  const copyShow = useRef();
  const result = useRef();
  const popupRef = useRef(null);

  const copyToClipboard = (showMEss, text, toggleResult) => {
    // Если браузер поддерживает Clipboard API, то копируем в буфер обмена
    if (window.isSecureContext && navigator.clipboard) {
      navigator.clipboard.writeText(text);
      showMEss.current.style.opacity = '1';
      toggleResult.current.classList.add('jelloHorizontal');
      setTimeout(() => (showMEss.current.style.opacity = '0', toggleResult.current.classList.remove('jelloHorizontal')), 5000);
    } else {
      popupRef.current.showModal();
      document.body.classList.add('scroll-lock');
    }
  };

  const changeUnion = (union, toggleResult) => {
    if (!pixelsPerRemIsCustom) {
      union === 'rem' ? setPixelsPerRem(16) : setPixelsPerRem(1);
    }
    toggleResult.current.classList.add('jelloHorizontal');
    setTimeout(() => toggleResult.current.classList.remove('jelloHorizontal'), 2000);
  };

  const { clampFunc, errorCode } = calculateClamp({
    minWidthPX,
    maxWidthPX,
    minValueSizePX,
    maxValueSizePX,
    pixelsPerRem,
    unitOfMeasurement,
  });

  const error = errorCode === 'invalidInput' ? t('invalidInput') : errorCode === 'minWidthError' ? t('minWidthError') : '';

  return (
    <div className='container'>
      <h1 className={`not_allocated ${styles['page-title']}`}>{t('calculatorTitle')}</h1>
      <p className={`not_allocated ${styles['page-description']}`}>
        {t('description1')}
      </p>
      <p className={`not_allocated ${styles['page-description']}`}>
        {t('description2')}
      </p>
      <p className={`not_allocated ${styles['page-description']}`}>
        {t('description3')}
      </p>
      <p className={`not_allocated ${styles['page-description']}`}>{t('exampleRem')}</p>

      <div className={styles['block']}>
        <Fields fields={fields} unitOfMeasurement={unitOfMeasurement} />
        <SelectUnit
          unitOfMeasurement={unitOfMeasurement}
          setUnitOfMeasurement={setUnitOfMeasurement}
          changeUnion={changeUnion}
          result={result}
        />
      </div>

      <ResultDisplay
        error={error}
        clampFunc={clampFunc}
        copyToClipboard={copyToClipboard}
        result={result}
        copyShow={copyShow}
      />

      <Popup clampFunc={clampFunc} popupRef={popupRef} />
    </div>
  );
};

export default ClampFunction;