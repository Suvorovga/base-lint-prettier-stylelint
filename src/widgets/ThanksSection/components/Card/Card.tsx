import styles from './Card.module.css';

interface CardProps {
    imgurl: string;
    text: string;
}

export const Card = ({ imgurl, text }: CardProps) => {
    return (
        <div className={styles.card}>
            <img className={styles.card__image} src={imgurl} alt="image card" />
            <p className={styles.card__text}>{text}</p>
        </div>
    );
};
