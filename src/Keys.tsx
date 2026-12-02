import { useState, useEffect } from 'react';
import { IItem } from './index';

export function Keys(props: { initialData: IItem[]; sorting: 'ASC' | 'DESC' }) {
    const { initialData, sorting } = props;

    // Состояние для хранения массива данных (чтобы можно было менять имена)
    const [items, setItems] = useState<IItem[]>(initialData);

    // Состояние для ID редактируемого элемента (null, если ничего не редактируем)
    const [editingId, setEditingId] = useState<number | null>(null);

    // Состояние для временного значения в инпуте (чтобы сохранять при отмене)
    const [editValue, setEditValue] = useState<string>('');

    // Синхронизируем данные при изменении initialData (если нужно)
    useEffect(() => {
        setItems(initialData);
    }, [initialData]);

    // Сортируем элементы по id
    const sortedItems = [...items].sort((a, b) => {
        return sorting === 'ASC' ? a.id - b.id : b.id - a.id;
    });

    // Обработчик клика по имени (начало редактирования)
    const handleStartEdit = (item: IItem) => {
        setEditingId(item.id);
        setEditValue(item.name);
    };

    // Обработчик сохранения (Enter)
    const handleSave = (id: number) => {
        setItems(
            items.map((item) =>
                item.id === id ? { ...item, name: editValue } : item,
            ),
        );
        setEditingId(null);
        setEditValue('');
    };

    // Обработчик отмены (Escape)
    const handleCancel = () => {
        setEditingId(null);
        setEditValue('');
    };

    // Обработчик изменения в инпуте
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setEditValue(e.target.value);
    };

    // Обработчик нажатия клавиш в инпуте
    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        id: number,
    ) => {
        if (e.key === 'Enter') {
            handleSave(id);
        } else if (e.key === 'Escape') {
            handleCancel();
        }
    };

    return (
        <div>
            <ul style={{ listStyle: 'none', padding: 0 }}>
                {sortedItems.map((item) => (
                    <li key={item.id} style={{ margin: '10px 0' }}>
                        {editingId === item.id ? (
                            <input
                                type="text"
                                value={editValue}
                                onChange={handleChange}
                                onKeyDown={(e) => handleKeyDown(e, item.id)}
                                autoFocus
                            />
                        ) : (
                            <span
                                onClick={() => handleStartEdit(item)}
                                style={{
                                    cursor: 'pointer',
                                    borderBottom: '1px dashed #ccc',
                                }}
                            >
                                {item.name}
                            </span>
                        )}
                    </li>
                ))}
            </ul>
        </div>
    );
}
