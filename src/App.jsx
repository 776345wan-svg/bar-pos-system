import React, { useState } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_URL,
  import.meta.env.VITE_SUPABASE_ANON_KEY
);
);

export default function App() {
  const [tab, setTab] = useState('点单');
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  async function loadProducts() {
    const { data, error } = await supabase
      .from('products')
      .select('*');

    if (error) {
      alert('读取商品失败：' + error.message);
      return;
    }

    setProducts(data || []);
  }

  function addToCart(product) {
    setCart(old => {
      const found = old.find(item => item.id === product.id);
      if (found) {
        return old.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...old, { ...product, quantity: 1 }];
    });
  }

  const total = cart.reduce(
    (sum, item) => sum + Number(item.price || 0) * item.quantity,
    0
  );

  return (
    <div style={{
      fontFamily: 'Arial',
      padding: 16,
      background: '#111827',
      color: 'white',
      minHeight: '100vh'
    }}>
      <h1>🍸 酒吧点单收银系统</h1>

      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
        {['点单', '商品', '库存', '订单', '客户', '员工'].map(name => (
          <button key={name} onClick={() => setTab(name)}
            style={{ padding: 12, borderRadius: 8 }}>
            {name}
          </button>
        ))}
      </div>

      <h2>{tab}</h2>

      {tab === '点单' && (
        <>
          <button onClick={loadProducts}>加载商品</button>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: 10,
            marginTop: 16
          }}>
            {products.map(product => (
              <button key={product.id}
                onClick={() => addToCart(product)}
                style={{ padding: 15, borderRadius: 10 }}>
                {product.name}
                <br />
                ¥{product.price}
              </button>
            ))}
          </div>

          <h3>购物车</h3>

          {cart.map(item => (
            <p key={item.id}>
              {item.name} × {item.quantity}
            </p>
          ))}

          <h2>合计：¥{total.toFixed(2)}</h2>

          <p>订单提交功能将在下一步接入。</p>
        </>
      )}

      {tab !== '点单' && (
        <p>{tab}管理页面正在搭建中。</p>
      )}
    </div>
  );
}
