import { Button } from '@app/common';
import { CheckboxButton } from '@app/common/ui/CheckboxButton/CheckboxButton';
import { useState } from 'react';

const HomePage = () => {
    const [selected, setSelected] = useState<string | undefined>('male');

    return (
        <>
            <Button>Пройти опрос</Button>
            {/* <div style={{ padding: '20px' }}>
                <RadioGroup
                    name="gender"
                    value={selected}
                    onChange={(value) => {
                        setSelected(value);
                    }}
                >
                    <RadioButton value="male" disabled checked>
                        Мужской
                    </RadioButton>
                    <RadioButton value="female">Женский</RadioButton>
                    <RadioButton value="other">Другой</RadioButton>
                </RadioGroup>
            </div> */}
            <div style={{ padding: '20px' }}>
                <CheckboxButton value="male">Мужской</CheckboxButton>
                <CheckboxButton value="female">Женский</CheckboxButton>
                <CheckboxButton value="other">Другой</CheckboxButton>
            </div>
        </>
    );
};

export default HomePage;
