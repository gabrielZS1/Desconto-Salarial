 btnCalcular = document.getElementById("btnCalcular");


      function CalcularSalario() {
        let txtMatri = document.getElementById("txtMatri").value;
        let txtNome = document.getElementById("txtNome").innerText;
        let txtRef = document.getElementById("txtRef").value;
        let Salario = document.getElementById("idSalario").value;
        let txtDesconto;
        let totalReceber;



        if (txtMatri === "", txtNome === "", txtRef === "", Salario === ""){
            alert ("Preencha todos os campos")
        }

        else {

        txtDesconto1 = (Salario * 7.5) / 100;
        txtDesconto2 = (Salario * 8) / 100;
        txtDesconto3 = (Salario * 10) / 100;
        txtDesconto4 = (Salario * 6) / 100;
        txtDesconto5 = (Salario * 1) / 100;
        5;
        txtDesconto =
          +txtDesconto1 +
          txtDesconto2 +
          txtDesconto3 +
          txtDesconto4 +
          txtDesconto5;

        document.getElementById("desconto").innerText =
          "Total de desconto: " + txtDesconto;

        totalReceber = Salario - txtDesconto;

        document.getElementById("totalReceber").innerText =
          "Total a receber: " + totalReceber;

        document.getElementById("INSS").innerText =
          "INSS(7.5%): " + txtDesconto1;

        document.getElementById("FGTS").innerText = "FGTS(8%): " + txtDesconto2;

        document.getElementById("IRRF").innerText =
          "IRRF(10%): " + txtDesconto3;

        document.getElementById("vlTransporte").innerText =
          "VALE TRANSPORTE(6%): " + txtDesconto4;

        document.getElementById("plSaude").innerText =
          "PLANO DE SAÚDE(1%): " + txtDesconto5;
      }
      }