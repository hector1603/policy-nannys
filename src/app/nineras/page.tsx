import PolicyLayout from '@/components/PolicyLayout'
import PolicySection, {
  PolicySubItem,
  PolicyList,
  SanctionsTable,
} from '@/components/PolicySection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Política para Niñeras - Nannys Home',
  description: 'Política de seguridad y privacidad para niñeras de Nannys Home',
}

export default function NinerasPage() {
  return (
    <PolicyLayout role="nineras">

      <PolicySection number="1" title="Introducción">
        <p>
          Nannys Home valora y respeta la privacidad de sus usuarios. Esta política describe cómo recopilamos,
          utilizamos, protegemos y compartimos la información personal de los usuarios de nuestra aplicación,
          en cumplimiento con la Ley Orgánica de Protección de Datos Personales de Ecuador.
        </p>
      </PolicySection>

      <PolicySection number="2" title="Información que recopilamos">
        <p className="mb-4">Recopilamos los siguientes tipos de información:</p>
        <PolicySubItem title="Datos de registro y verificación">
          Nombre, cédula, correo, teléfono, dirección, antecedentes penales, referencias laborales.
        </PolicySubItem>
        <PolicySubItem title="Fotografía de perfil">
          Debe ser actual (no selfies), con fondo blanco, rostro descubierto, sin exceso de joyas y con blusa/camiseta color rosado.
        </PolicySubItem>
        <PolicySubItem title="Datos de ubicación">
          Geolocalización en tiempo real, activa únicamente durante las horas de servicio para garantizar la seguridad de todos.
        </PolicySubItem>
        <PolicySubItem title="Datos de pago">
          Información necesaria para procesar sus pagos.
        </PolicySubItem>
        <PolicySubItem title="Historial de servicio">
          Evaluaciones, reportes e interacciones dentro de la aplicación.
        </PolicySubItem>
      </PolicySection>

      <PolicySection number="3" title="Términos y condiciones para Niñeras">
        <PolicySubItem title="Compromiso laboral">
          Las Nannys deben cumplir con los horarios y compromisos. La ausencia sin aviso resultará en la suspensión de su perfil.
        </PolicySubItem>
        <PolicySubItem title="Compromiso de la app e ingreso de su hoja de vida">
          La fotografía debe ser actual (no se aceptan selfie) fondo blanco, el rostro descubierto, no exceso de joyas, con camiseta o blusa de color rosado, mantener conectado el dispositivo a una red Wifi o datos móviles.
        </PolicySubItem>
        <PolicySubItem title="Vestimenta y presentación">
          Se exige una presentación adecuada en entrevistas y trabajos (la vestimenta es con uniforme de la agencia). Asistir puntuales, correctamente bien uniformadas, prohibido exceso de perfume, maquillaje, joyas o maletas. De lo contrario, se aplicarán sanciones. Expresarse con un lenguaje adecuado y explicar su experiencia laboral. Si en la entrevista se modifican algunos puntos, informar de inmediato a la agencia.
        </PolicySubItem>
        <PolicySubItem title="Puntualidad">
          Llegar puntual a la entrevista o trabajo, si se presenta alguna dificultad en la movilización contactarse con la familia o con soporte de la APP. Si llega tarde a un turno se recuperará el tiempo al finalizar la jornada.
        </PolicySubItem>
        <PolicySubItem title="Prohibición de adelantos">
          No se permite solicitar adelantos a las familias. El incumplimiento resultará en la suspensión de la cuenta.
        </PolicySubItem>
        <PolicySubItem title="Renuncias sin previo aviso">
          Si una Nanny renuncia sin dar 15 días de anticipación, será penalizada con la suspensión de su cuenta y una posible multa según la legislación ecuatoriana. Si la Nanny renuncia repentinamente será descontado el valor de un día de trabajo por daños y perjuicios de la familia.
        </PolicySubItem>
        <PolicySubItem title="Reemplazos">
          Si por fuerza mayor no puede asistir, deberá notificar a la familia para que ellos puedan solicitar una Nanny de reemplazo.
        </PolicySubItem>
        <PolicySubItem title="Casos de robo o faltas graves">
          Cualquier reporte de robo será investigado y, si se confirma, la Nanny será bloqueada permanentemente y se notificará a las autoridades.
        </PolicySubItem>
        <PolicySubItem title="Salida de la agencia">
          Su salida de la agencia será por falta de compromiso en las capacitaciones, malas referencias de la familia y caso de robo, el reingreso será investigado y analizado por el soporte, en caso de dar la aprobación del reingreso deberá cancelar el valor del mismo.
        </PolicySubItem>
        <PolicySubItem title="Código de buena conducta y respeto">
          Usted se compromete a mantener una comunicación y comportamiento profesional y respetuoso en todo momento dentro de la plataforma y durante la prestación del servicio. Está estrictamente prohibido el uso de lenguaje ofensivo, insultos, comentarios despectivos o cualquier forma de acoso basado en la religión, cultura, ideología política, origen étnico, género, orientación sexual o cualquier otra condición personal de la familia o sus miembros. El incumplimiento de esta norma resultará en la investigación inmediata del caso y puede conducir a la suspensión o eliminación permanente de su cuenta.
        </PolicySubItem>
        <PolicySubItem title="Postulaciones">
          Revisar correctamente el perfil y funciones de cada requerimiento, postularse acorde a los requisitos. Cuando se postulan ya no puede eliminar la postulación y tienen que asistir a la entrevista en caso de ser seleccionadas. Si se postularon en la jornada de un día es obligatorio activar su ubicación actual en vivo.
        </PolicySubItem>
        <PolicySubItem title="Pagos">
          Los pagos mensuales serán cancelados directamente a sus cuentas bancarias. Cuando se cubran turnos, reemplazos o eventos esos valores ingresarán directamente a la cuenta de la agencia y serán depositados en sus cuentas los días viernes de cada semana. Los pagos se realizan desde la cuenta del Banco del Pichincha - Nannys Home, si las nannys tienen cuenta en otros bancos o cooperativas se debitará el valor de cada banco.
        </PolicySubItem>
        <PolicySubItem title="Certificados">
          Si la nanny necesita un certificado laboral o de honorabilidad lo puede solicitar por soporte técnico de la App, previamente cancelando el valor de $5.
        </PolicySubItem>
        <PolicySubItem title="Capacitaciones">
          Es obligatorio que sigan una formación constante, eso garantiza a las familias un excelente cuidado y a ustedes más conocimiento en distintas áreas.
        </PolicySubItem>
      </PolicySection>

      <PolicySection number="4" title="Protocolo para reportar incidentes graves">
        <p className="mb-4">
          Su seguridad es primordial. Para reportar incidentes (ej., maltrato por parte de la familia,
          sospechas de maltrato infantil), siga estos pasos:
        </p>
        <PolicySubItem title="Reporte inmediato">
          Notifique el incidente de inmediato a través del canal de soporte de la app.
        </PolicySubItem>
        <PolicySubItem title="Recopilación de evidencia">
          Si es seguro, recopila evidencia clara (fotos, mensajes, grabaciones de audio).
        </PolicySubItem>
        <PolicySubItem title="Investigación y acción">
          Nannys Home iniciará una investigación. De confirmarse el maltrato hacia usted, la cuenta del cliente será suspendida y se tomarán acciones legales. Los reportes falsos acarrearán sanciones.
        </PolicySubItem>
      </PolicySection>

      <PolicySection number="5" title="Multas y sanciones">
        <SanctionsTable rows={[
          { situation: 'Abandono del trabajo sin aviso', sanction: 'Suspensión de la plataforma por 6 meses.' },
          { situation: 'Robo comprobado', sanction: 'Investigación inmediata, expulsión permanente y denuncia legal.' },
          { situation: 'Solicitud de adelantos no autorizada', sanction: 'Penalización y reducción de oportunidades.' },
          { situation: 'Maltrato o negligencia comprobada', sanction: 'Investigación inmediata, expulsión permanente y denuncia legal.' },
        ]} />
      </PolicySection>

      <PolicySection number="6" title="Uso, compartición y seguridad de los datos">
        <PolicySubItem title="Uso de la información">
          Utilizamos sus datos para verificar su identidad y antecedentes, facilitar la conexión con familias, procesar pagos, mejorar la app y garantizar la seguridad.
        </PolicySubItem>
        <PolicySubItem title="Compartición de datos">
          Sus datos solo se comparten con autoridades por requerimiento legal, con proveedores de pago/seguridad, o con su consentimiento para referencias.
        </PolicySubItem>
        <PolicySubItem title="Seguridad de los datos">
          Implementamos cifrado, autenticación de dos factores y monitoreo continuo. Su ubicación en tiempo real solo se comparte con la familia durante su servicio.
        </PolicySubItem>
      </PolicySection>

      <PolicySection number="7" title="Sus derechos y funciones de la app">
        <PolicySubItem title="Sus derechos">
          Puede acceder, rectificar, eliminar sus datos personales y revocar su consentimiento.
        </PolicySubItem>
        <PolicySubItem title="Ubicación en tiempo real">
          Se activa solo durante el servicio con su consentimiento. Puede desactivarla desde la configuración.
        </PolicySubItem>
        <PolicySubItem title="Código de seguridad">
          Intercambie el código único con los padres al inicio y final del servicio para verificación.
        </PolicySubItem>
      </PolicySection>

      <PolicySection number="8" title="Confidencialidad, retención y eliminación de datos">
        <PolicySubItem title="Confidencialidad">
          Se compromete a mantener la confidencialidad de la información de las familias.
        </PolicySubItem>
        <PolicySubItem title="Retención">
          Sus datos se conservan mientras su cuenta esté activa y hasta 5 años después de su última actividad (o el período mínimo que exija la ley).
        </PolicySubItem>
        <PolicySubItem title="Eliminación">
          Pasado este plazo, los datos se eliminan de forma segura e irreversible. Las copias de respaldo se anonimizan o eliminan en el siguiente ciclo.
        </PolicySubItem>
        <PolicySubItem title="Procedimiento de eliminación de cuenta">
          Puede solicitar la eliminación de su cuenta y datos contactando a soporte. Los datos se eliminarán según lo establecido en nuestra política de retención, salvo obligación legal de conservarlos.
        </PolicySubItem>
      </PolicySection>

      <PolicySection number="9" title="Notificación de brechas de seguridad">
        <p>
          En caso de una violación de seguridad que afecte sus datos personales, le notificaremos de manera
          clara y oportuna (en un plazo no mayor a 72 horas desde que tengamos conocimiento), detallando
          la naturaleza del incidente y las medidas tomadas.
        </p>
      </PolicySection>

      <PolicySection number="10" title="Actualizaciones, soporte y buenas prácticas">
        <PolicySubItem title="Actualizaciones de la Política">
          Le notificaremos sobre cambios significativos mediante notificaciones en la app o por correo electrónico.
        </PolicySubItem>
        <PolicySubItem title="Actualizaciones de Seguridad">
          La app se actualiza y somete a pruebas periódicas de seguridad.
        </PolicySubItem>
        <PolicySubItem title="Soporte">
          Reporte problemas a través del canal de soporte en la app.
        </PolicySubItem>
        <PolicySubItem title="Buenas Prácticas">
          Para su seguridad, nunca comparta su contraseña o códigos de seguridad con terceros. Mantenga actualizada la aplicación.
        </PolicySubItem>
      </PolicySection>

    </PolicyLayout>
  )
}
