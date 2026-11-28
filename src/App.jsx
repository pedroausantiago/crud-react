import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';

import {
    adicionarItem,
    atualizarItem,
    removerItem
} from './itemsSlice';

import styles from './App.module.css';

function App() {
    const [item, setItem] = useState('');

    const itens = useSelector(state => state.items);
    const dispatch = useDispatch();

    function adicionar() {
        if (item.trim() === '') {
            return;
        }

        dispatch(adicionarItem(item.trim()));
        setItem('');
    }

    function atualizar(indice) {
        const novoValor = prompt(
            'Digite o novo valor:',
            itens[indice]
        );

        if (novoValor !== null && novoValor.trim() !== '') {
            dispatch(atualizarItem({
                indice: indice,
                valor: novoValor.trim()
            }));
        }
    }

    function remover(indice) {
        dispatch(removerItem(indice));
    }

    return (
        <main className={styles.container}>
            <h1>Controle de Itens</h1>

            <p className={styles.subtitulo}>
                CRUD com React e Redux
            </p>

            <div className={styles.formulario}>
                <input
                    type="text"
                    placeholder="Digite um item"
                    aria-label="Nome do item"
                    value={item}
                    onChange={e => setItem(e.target.value)}
                />

                <button onClick={adicionar}>
                    Adicionar
                </button>
            </div>

            <h2>Itens cadastrados</h2>

            {itens.length === 0 && (
                <p className={styles.vazio}>
                    Nenhum item cadastrado.
                </p>
            )}

            <ul className={styles.lista}>
                {itens.map((valor, indice) => (
                    <li key={indice} className={styles.item}>
                        <span>{valor}</span>

                        <div className={styles.acoes}>
                            <button
                                className={styles.atualizar}
                                onClick={() => atualizar(indice)}
                            >
                                Atualizar
                            </button>

                            <button
                                className={styles.remover}
                                onClick={() => remover(indice)}
                            >
                                Remover
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </main>
    );
}

export default App;