document.addEventListener("DOMContentLoaded", () => {
  const $ = go.GraphObject.make;

  const diagram = $(go.Diagram, "diagram-container", {
    layout: $(go.TreeLayout, {
      angle: 90,
      nodeSpacing: 40,
      layerSpacing: 70
    }),
    "undoManager.isEnabled": true,
    initialContentAlignment: go.Spot.Center
  });

  diagram.nodeTemplate =
    $(go.Node, "Auto",
      {
        toolTip:
          $(go.Adornment, "Auto",
            $(go.Shape, {
              fill: "#2D2D2D",
              stroke: null
            }),
            $(go.TextBlock, {
              margin: 8,
              stroke: "white",
              font: "12px Arial"
            },
            new go.Binding("text", "tooltip"))
          )
      },
      $(go.Shape, "RoundedRectangle", {
        strokeWidth: 2,
        stroke: null,
        portId: "",
        fromLinkable: true,
        toLinkable: true
      },
      new go.Binding("fill", "color")),
      $(go.TextBlock, {
        margin: 12,
        stroke: "#ffffff",
        font: "bold 14px Arial",
        wrap: go.TextBlock.WrapFit,
        textAlign: "center",
        width: 160
      },
      new go.Binding("text", "text"))
    );

  diagram.linkTemplate =
    $(go.Link, {
        routing: go.Link.Orthogonal,
        corner: 10
      },
      $(go.Shape, {
        strokeWidth: 2,
        stroke: "#777"
      }),
      $(go.Shape, {
        toArrow: "Standard",
        fill: "#777",
        stroke: null
      })
    );

  const userMentalModel = {
    nodes: [
      {
        key: "login",
        text: "Abrir la App",
        color: "#4CAF50",
        tooltip: "El usuario solo piensa en abrir la aplicación e ingresar."
      },
      {
        key: "transfer",
        text: "Transferir Dinero",
        color: "#4CAF50",
        tooltip: "El usuario percibe una acción simple y directa."
      },
      {
        key: "check",
        text: "Ver mi Saldo",
        color: "#4CAF50",
        tooltip: "Consulta rápida, sin considerar procesos internos."
      },
      {
        key: "pay_bill",
        text: "Pagar Factura",
        color: "#4CAF50",
        tooltip: "El usuario no percibe la complejidad del pago."
      },
      {
        key: "logout",
        text: "Cerrar Sesión",
        color: "#4CAF50",
        tooltip: "Solo ve un botón para salir."
      }
    ],
    links: [
      { from: "login", to: "transfer" },
      { from: "login", to: "check" },
      { from: "login", to: "pay_bill" },
      { from: "transfer", to: "logout" },
      { from: "check", to: "logout" },
      { from: "pay_bill", to: "logout" }
    ]
  };

  const systemConceptualModel = {
    nodes: [
      {
        key: "login",
        text: "Inicio de Sesión",
        color: "#F44336",
        tooltip: "Verificación de credenciales en el servidor."
      },
      {
        key: "two_factor_auth",
        text: "Autenticación 2FA",
        color: "#F44336",
        tooltip: "Validación adicional mediante código."
      },
      {
        key: "dashboard",
        text: "Cargar Dashboard",
        color: "#F44336",
        tooltip: "Carga de saldo, movimientos y datos del usuario."
      },
      {
        key: "select_action",
        text: "Seleccionar Acción",
        color: "#F44336",
        tooltip: "El usuario elige transferir, pagar o consultar."
      },
      {
        key: "transfer_form",
        text: "Formulario de Transferencia",
        color: "#F44336",
        tooltip: "Ingreso y validación inicial de datos."
      },
      {
        key: "verify_balance",
        text: "Verificar Saldo",
        color: "#F44336",
        tooltip: "El backend valida si hay fondos suficientes."
      },
      {
        key: "validate_recipient",
        text: "Validar Destinatario",
        color: "#F44336",
        tooltip: "Se comprueba que la cuenta de destino exista."
      },
      {
        key: "execute_transfer",
        text: "Ejecutar Transacción",
        color: "#F44336",
        tooltip: "Se realiza la operación en base de datos."
      },
      {
        key: "generate_receipt",
        text: "Generar Recibo",
        color: "#F44336",
        tooltip: "Se registra la operación y se notifica al usuario."
      },
      {
        key: "logout",
        text: "Cerrar Sesión del Sistema",
        color: "#F44336",
        tooltip: "El sistema invalida el token o sesión activa."
      }
    ],
    links: [
      { from: "login", to: "two_factor_auth" },
      { from: "two_factor_auth", to: "dashboard" },
      { from: "dashboard", to: "select_action" },
      { from: "select_action", to: "transfer_form" },
      { from: "select_action", to: "generate_receipt" },
      { from: "transfer_form", to: "verify_balance" },
      { from: "verify_balance", to: "validate_recipient" },
      { from: "validate_recipient", to: "execute_transfer" },
      { from: "execute_transfer", to: "generate_receipt" },
      { from: "generate_receipt", to: "logout" },
      { from: "dashboard", to: "logout" }
    ]
  };

  let isUserView = true;
  const toggleButton = document.getElementById("toggleButton");

  function updateDiagram() {
    diagram.model = new go.GraphLinksModel(
      isUserView ? userMentalModel.nodes : systemConceptualModel.nodes,
      isUserView ? userMentalModel.links : systemConceptualModel.links
    );

    diagram.zoomToFit();
  }

  updateDiagram();

  toggleButton.addEventListener("click", () => {
    isUserView = !isUserView;
    updateDiagram();

    toggleButton.textContent = isUserView
      ? "Ver Modelo Conceptual del Sistema"
      : "Ver Modelo Mental del Usuario";
  });
});