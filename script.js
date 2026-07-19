const ctaBtn = document.querySelector('#cta-btn');
const contatoSection = document.querySelector('#contato');
const form = document.querySelector('.form-container');
const cepInput = document.querySelector('#cep');
const ruaInput = document.querySelector('#rua');
const bairroInput = document.querySelector('#bairro');
const cidadeInput = document.querySelector('#cidade');

ctaBtn.addEventListener('click', () => {
    contatoSection.scrollIntoView({ behavior: 'smooth' });
});


cepInput.addEventListener('blur', async () => {
    const cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) {
        alert('Por favor, digite um CEP válido com 8 números.');
        return;
    }

    try {
        const url = `https://viacep.com.br/ws/${cep}/json/`;
        const resposta = await fetch(url);
        const dados = await resposta.json();

        if (dados.erro) {
            alert('CEP não encontrado!');
            return;
        }

        ruaInput.value = dados.logradouro;
        bairroInput.value = dados.bairro;
        cidadeInput.value = dados.localidade;

    } catch (erro) {
        alert('Erro ao buscar o CEP. Tente novamente mais tarde.');
        console.error(erro);
    }
});

form.addEventListener('keydown', (evento) => {   
    if (evento.key === 'Enter' && evento.target.tagName !== 'TEXTAREA') {
        evento.preventDefault();        
        
        if (evento.target.id === 'cep') {
            evento.target.blur();
        }
    }
});

form.addEventListener('submit', (evento) => {
    evento.preventDefault();

    const nomeUsuario = document.querySelector('#name').value;

    form.innerHTML = `
        <div style="text-align: center; padding: 20px;">
            <h3 style="color: #c0639c; margin-bottom: 10px;">Obrigada, ${nomeUsuario}!</h3>
            <p>Sua mensagem foi enviada com sucesso. Em breve entrarei em contato.</p>
        </div>
    `;
});