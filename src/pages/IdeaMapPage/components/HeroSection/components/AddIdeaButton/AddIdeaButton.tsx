import { Button } from '@app/common';
import { Dialog } from '@app/common/ui/Dialog';
import { useState } from 'react';

import styles from './AddIdeaButton.module.css';
import { IdeaForm } from './components';

export const AddIdeaButton = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const handleClick = () => {
        setIsOpen((prev) => !prev);
    };

    return (
        <>
            <Button className={styles.hero__button} onClick={handleClick}>
                ДОБАВИТЬ ИДЕЮ
            </Button>
            <Dialog open={isOpen} onOpenChange={setIsOpen} title="Добавить свою идею">
                <IdeaForm
                    handleCloseDialog={() => {
                        setIsOpen(false);
                    }}
                />
            </Dialog>
        </>
    );
};
