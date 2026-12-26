<p align="center"><img src="web/mark.png" alt="" width="96"></p>

# JAIDIS DADOS VIEW para Android

Assista novamente aos seus voos do INAV Blackbox. Arraste a linha do tempo para comparar a trajetória com a altitude, a velocidade, os satélites e os comandos do rádio no mesmo instante.

**Desenvolvido por Jaidis Wangney** · Versão 1.2.0 · Android 8.0 ou superior · Interface em português

## Primeiro voo

1. Instale o APK e mantenha o Android System WebView atualizado. Ao abrir, toque na tela para pular a apresentação.
2. Toque em **Importar → Selecionar arquivo** e escolha o log no seletor do Android. Se houver mais de uma sessão válida, escolha a que deseja reproduzir.
3. Pressione **▶**. Use os botões de 10 segundos ou toque na rota para mudar de instante. Toque no número **1×** para ajustar a velocidade.
4. Toque no **nome do voo** para abrir o resumo, mudar o ícone da aeronave ou ir diretamente ao horário de um valor máximo.
5. Para salvar o resultado, use o botão da **seta para baixo** no topo. Selecione o formato e o local no Android.

A demonstração incluída no código é uma asa fixa com trajetória simulada. Importe [multirrotor.csv](exemplos/multirrotor.csv) para ver o ícone mudar e experimentar os dois sticks. Ambos os exemplos são fictícios.

## Leitura e controles

| Recurso | Como usar |
| --- | --- |
| Entrada | TXT, BBL, BFL e LOG com conteúdo INAV Blackbox compatível. Também aceita CSV com GPS, GPX e KML. |
| Mapa | Arraste em **2D** para deslocar a vista e em **3D** para girar e inclinar. Aproxime com dois dedos. **Seguir** acompanha a aeronave. |
| Tela cheia | Toque no botão com quatro cantos. Use o mesmo botão ou **Voltar** para recuperar os instrumentos. |
| Telemetria | Veja altitude, distância percorrida, distância da base, velocidade e tensão da bateria conforme os campos gravados. |
| Satélites | Toque no contador GPS para ver o gráfico de satélites. Toque de novo para voltar à velocidade e à altitude. |
| Sticks | Com os quatro canais `rcData`, veja aileron, profundor, leme e acelerador. Toque em **%** para alternar para µs e em **Modo 2** para escolher os modos 1 a 4 ou inverter um eixo. |
| Intervalo | Quando o programa estima o fim do voo, alterne entre **Trecho do voo** e **Registro completo**. Os arquivos exportados usam o registro completo da sessão selecionada. |
| Exportação | HTML para reabrir o replay em um navegador, CSV para planilhas, GPX para trilhas e KML com passeio 3D para o Google Earth. |

Em pé, o painel de voo fica abaixo do mapa. Ao girar a tela, os instrumentos ficam nas laterais. A posição da reprodução é mantida.

### Identificação da aeronave

O modo automático consulta os estados de voo compatíveis do INAV, os canais de navegação e o tipo declarado no arquivo. Uma asa fixa aparece como avião. Um multirrotor aparece com quatro rotores, independentemente do número de motores. Sem indicação suficiente, ou com dados conflitantes, surge uma seta. Toque no nome do arquivo para escolher **Automático**, **Asa fixa** ou **Multirrotor**. O log original permanece intacto.

Os sticks representam os sinais recebidos pela controladora. Curvas, trims e mixagens do rádio podem mudar esses valores. Sem os quatro canais, o painel fica oculto. Campos ausentes aparecem com um traço. Em trilhas sem horário, cada ponto vale um segundo apenas para a reprodução.

## Mapas e privacidade

O app inicia offline. Nesta distribuição pública, a trajetória aparece sobre uma grade em metros. Use o globo ou o menu de camadas para consultar imagens da Esri e elevação da AWS. A cobertura depende da região e da conexão. A imagem online não é incorporada ao HTML.

O app abre arquivos escolhidos no Android e processa os dados no dispositivo. A única permissão declarada é `INTERNET`. Com o mapa online ativado, os provedores recebem consultas de imagens que permitem inferir a região do voo. O replay e os arquivos exportados podem conter coordenadas e horários. Confira esses dados antes de compartilhar ou publicar.

## Se a visualização parar

Se o Android interromper o WebView, toque em **Reabrir** para usar o modo leve. Esse modo reduz a resolução da superfície e desenha o relevo por software. **Salvar HTML** guarda uma cópia independente do visualizador com a demonstração inicial. Escolha uma pasta e abra o arquivo em um navegador com JavaScript. Para guardar um voo importado enquanto o aplicativo está aberto, use **Exportar → Replay local**.

## Compilar a partir do código

Use o JDK 17 ou 21, Android SDK Platform 35, Build Tools 35.0.0 e Node.js 18 ou superior no PATH. O Gradle Wrapper 8.9 acompanha o projeto. A primeira compilação precisa de internet para obter as dependências de desenvolvimento.

No Android Studio, abra a pasta que contém `settings.gradle`, sincronize e execute o módulo `app`. Pelo terminal, configure `ANDROID_HOME` para o SDK ou use `local.properties` com `sdk.dir`.

**Windows com PowerShell**

```powershell
node tests/voos.cjs
.\gradlew.bat :app:assembleDebug
```

**Linux e macOS**

```sh
node tests/voos.cjs
chmod +x gradlew
./gradlew :app:assembleDebug
```

O APK de teste fica em `app/build/outputs/apk/debug/app-debug.apk`. Para instalar com um dispositivo de desenvolvimento conectado, use `adb install -r app/build/outputs/apk/debug/app-debug.apk`. Uma instalação existente com outra assinatura exige uma nova instalação ou um identificador de pacote diferente.

Para editar a interface, altere os arquivos de `web/`. O Gradle executa `node interface.cjs` antes de empacotar o aplicativo. Também é possível executar esse comando na raiz e abrir `app/src/main/assets/index.html` diretamente no navegador para testar a demonstração. Não edite o HTML gerado.

## Publicação e créditos

Mantenha fora do repositório os registros pessoais, arquivos exportados, mapas particulares e chaves de assinatura. Para distribuir uma versão própria, gere um APK assinado no Android Studio, use uma chave sua e guarde-a para futuras atualizações. Este projeto contém apenas dados simulados.

Os créditos dos ícones Lucide, da fonte Inter e das fontes de elevação estão em [web/licenses.txt](web/licenses.txt). O Gradle Wrapper acompanha sua [licença](gradle/wrapper/LICENSE). As informações sobre a camada ativa ficam no canto inferior do mapa.
