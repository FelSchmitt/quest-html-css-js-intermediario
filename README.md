# Quest Concluída

Fala Questers! Terminei a segunda Quest do módulo de FrontEnd com o design no site do Figma:

https://www.figma.com/file/zBKnYG9UNdUiIr8ClQTWSG/?node-id=3%3A2

## Um pouco sobre como foi feito

[<img src="./images/readme/screenshot-1.png" alt="screenshot do html">]

Aqui no HTML, no começo eu coloquei as tags input direto dentro da div formulário, só que eu usei o pseudoelemento ::after no CSS pra adicionar o texto vermelho de "campo obrigatório" quando o campo fica vazio e clica em enviar, e o ::after não funciona diretamente com inputs, então a solução foi criar uma lista e usar o ::after nas tags li. Também no campo pra escrever a mensagem ao invés de input de texto usei uma tag textarea, porque acho que fica mais semântico e o texto escrito seria maior.



[<img src="./images/readme/screenshot-2.png" alt="screenshot do html - 2">]

Usei o onclick no botão pra chamar diretamente a função do javascript e não ter que criar mais uma variável no JS, selecionar o botão e adicionar um eventListener, pra poder deixar o código mais curto e fácil. Mas fiquei na dúvida se isso é uma boa prática, no caso de ser melhor dividir responsabilidades



[<img src="./images/readme/screenshot-3.png" alt="screenshot do css">]

Usei classes pra deixar os campos verdes ou vermelhos e mostrar o texto de campo obrigatório, assim dá pra adicionar e remover as classes das tags li no JS de acordo se o campo foi preenchido ou não.

[<img src="./images/readme/screenshot-4.png" alt="screenshot do js">]

No JavaScript selecionei todos os inputs e o textarea com a tag .preencher e usei o forEach pra atribuir a variável 'campoPreenchidoOuNao' como true ou false pra cada. Se o valor do input for diferente de "" (quando tem algo escrito) a variável retorna true, adiciona a classe campo-preenchido e remove a classe campo-vazio, se não retorna false (se for igual a vazio "") e faz o inverso, adiciona campo-vazio e remove campo-preenchido.

### Espero que meu código tenha ficado limpo e bem estruturado, quebrei bastante a cabeça kkkk