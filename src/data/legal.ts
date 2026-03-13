export interface LegalSection {
  title: string;
  content: string;
}

export const LAST_UPDATED = "Marzo 2026";
export const CONTACT_EMAIL = "mateo.florezarroyo@gmail.com";

export const privacyPolicy: LegalSection[] = [
  {
    title: "1. Introducción y Marco Legal",
    content: `
      <p>La presente Política de Privacidad (en adelante, la "Política") tiene como objetivo informar a los usuarios de la aplicación móvil SYSPOS (en adelante, la "Aplicación") sobre el tratamiento de sus datos personales, en cumplimiento de la <strong>Ley Estatutaria 1581 de 2012</strong> (Ley de Protección de Datos Personales), el <strong>Decreto Reglamentario 1377 de 2013</strong>, y demás normatividad vigente en la República de Colombia en materia de protección de datos y habeas data.</p>
      <p>SYSPOS, en su calidad de <strong>Responsable del Tratamiento</strong> de datos personales, se compromete a garantizar la privacidad, la seguridad y la confidencialidad de la información personal de sus usuarios, adoptando las medidas técnicas, humanas y administrativas necesarias para otorgar seguridad a los registros, evitando su adulteración, pérdida, consulta, uso o acceso no autorizado o fraudulento.</p>
      <p>Al registrarse y utilizar la Aplicación, el usuario manifiesta haber leído, entendido y aceptado los términos aquí contenidos, otorgando su consentimiento previo, expreso e informado para el tratamiento de sus datos personales conforme a lo descrito en esta Política.</p>
    `,
  },
  {
    title: "2. Responsable del Tratamiento",
    content: `
      <p>El responsable del tratamiento de los datos personales es:</p>
      <ul>
        <li><strong>Nombre:</strong> SYSPOS</li>
        <li><strong>Correo electrónico de contacto:</strong> mateo.florezarroyo@gmail.com</li>
        <li><strong>País:</strong> Colombia</li>
      </ul>
      <p>Para cualquier solicitud, queja, reclamo o consulta relacionada con el tratamiento de datos personales, el titular podrá comunicarse al correo electrónico indicado. Las solicitudes serán atendidas en los plazos establecidos por la Ley 1581 de 2012 y sus decretos reglamentarios.</p>
    `,
  },
  {
    title: "3. Definiciones",
    content: `
      <p>De conformidad con la Ley 1581 de 2012, para efectos de la presente Política se entenderá por:</p>
      <ul>
        <li><strong>Autorización:</strong> Consentimiento previo, expreso e informado del Titular para llevar a cabo el Tratamiento de datos personales.</li>
        <li><strong>Base de Datos:</strong> Conjunto organizado de datos personales que sea objeto de Tratamiento.</li>
        <li><strong>Dato Personal:</strong> Cualquier información vinculada o que pueda asociarse a una o varias personas naturales determinadas o determinables.</li>
        <li><strong>Dato Sensible:</strong> Aquellos que afectan la intimidad del Titular o cuyo uso indebido puede generar discriminación, tales como aquellos que revelen el origen racial o étnico, la orientación política, las convicciones religiosas o filosóficas, la pertenencia a sindicatos, organizaciones sociales, de derechos humanos o que promueva intereses de cualquier partido político, así como los datos relativos a la salud, a la vida sexual, y los datos biométricos.</li>
        <li><strong>Encargado del Tratamiento:</strong> Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros, realice el Tratamiento de datos personales por cuenta del Responsable del Tratamiento.</li>
        <li><strong>Responsable del Tratamiento:</strong> Persona natural o jurídica, pública o privada, que por sí misma o en asocio con otros, decida sobre la base de datos y/o el Tratamiento de los datos.</li>
        <li><strong>Titular:</strong> Persona natural cuyos datos personales sean objeto de Tratamiento.</li>
        <li><strong>Tratamiento:</strong> Cualquier operación o conjunto de operaciones sobre datos personales, tales como la recolección, almacenamiento, uso, circulación o supresión.</li>
        <li><strong>Transferencia:</strong> Acto de enviar datos personales a un receptor que, a su vez, se convierte en responsable del tratamiento.</li>
        <li><strong>Transmisión:</strong> Tratamiento de datos personales que implica la comunicación de los mismos dentro o fuera del territorio de la República de Colombia.</li>
      </ul>
    `,
  },
  {
    title: "4. Datos Personales Recolectados",
    content: `
      <p>SYSPOS recopila y trata los siguientes datos personales necesarios para la prestación del servicio:</p>
      <h3>4.1. Datos de Registro y Autenticación</h3>
      <ul>
        <li>Correo electrónico del usuario</li>
        <li>Nombre completo o nombre del negocio</li>
        <li>Credenciales de autenticación (gestionadas mediante Firebase Authentication, servicio proporcionado por Google LLC)</li>
      </ul>
      <h3>4.2. Datos Empresariales y Comerciales</h3>
      <ul>
        <li>Nombre de la empresa o establecimiento comercial</li>
        <li>NIT o identificación tributaria del negocio</li>
        <li>Dirección del establecimiento comercial</li>
        <li>Información de inventario: productos, categorías, marcas, precios, cantidades, fechas de vencimiento, proveedores</li>
        <li>Información de ventas y transacciones comerciales</li>
        <li>Registros de flujo de caja: apertura y cierre de caja, movimientos de entrada y salida de dinero</li>
        <li>Cuentas por cobrar y registros de créditos a clientes</li>
        <li>Información de impuestos configurados</li>
      </ul>
      <h3>4.3. Datos Técnicos y de Uso</h3>
      <ul>
        <li>Identificadores del dispositivo (para autenticación y seguridad)</li>
        <li>Registros de actividad dentro de la aplicación (logs de uso)</li>
        <li>Información del tenant (identificador de organización en arquitectura multi-tenant)</li>
      </ul>
      <p><strong>SYSPOS no recopila datos sensibles</strong> según la definición de la Ley 1581 de 2012. No se solicitan datos biométricos, de salud, orientación sexual, afiliación política, creencias religiosas ni origen étnico o racial.</p>
    `,
  },
  {
    title: "5. Finalidades del Tratamiento",
    content: `
      <p>Los datos personales recolectados por SYSPOS serán utilizados para las siguientes finalidades:</p>
      <h3>5.1. Finalidades Principales (necesarias para la prestación del servicio)</h3>
      <ul>
        <li>Gestionar la creación, activación y administración de la cuenta del usuario en la plataforma.</li>
        <li>Proveer las funcionalidades de punto de venta, gestión de inventario, flujo de caja, cuentas por cobrar y demás módulos de la Aplicación.</li>
        <li>Procesar y registrar las transacciones comerciales realizadas por el usuario a través de la Aplicación.</li>
        <li>Generar reportes, estadísticas y dashboards de desempeño del negocio del usuario.</li>
        <li>Garantizar la seguridad de la cuenta y autenticar la identidad del usuario.</li>
        <li>Brindar soporte técnico y atender solicitudes, quejas y reclamos.</li>
        <li>Mantener la integridad y disponibilidad de los datos del usuario dentro de la plataforma.</li>
      </ul>
      <h3>5.2. Finalidades Secundarias (opcionales)</h3>
      <ul>
        <li>Enviar comunicaciones informativas sobre actualizaciones de la Aplicación, nuevas funcionalidades o mejoras del servicio.</li>
        <li>Realizar análisis estadísticos internos para mejorar la calidad del servicio (datos anonimizados y agregados).</li>
        <li>Cumplir con obligaciones legales, regulatorias o judiciales que apliquen en la República de Colombia.</li>
      </ul>
      <p><strong>SYSPOS no vende, arrienda, comercializa ni comparte datos personales de sus usuarios con terceros con fines publicitarios, de marketing o cualquier finalidad comercial ajena a la prestación del servicio.</strong></p>
    `,
  },
  {
    title: "6. Autorización y Consentimiento",
    content: `
      <p>De conformidad con el artículo 9 de la Ley 1581 de 2012, SYSPOS obtendrá la autorización previa, expresa e informada del titular para el tratamiento de sus datos personales. Dicha autorización se obtendrá al momento del registro en la Aplicación.</p>
      <p>La autorización del titular no será necesaria cuando se trate de:</p>
      <ul>
        <li>Información requerida por una entidad pública o administrativa en ejercicio de sus funciones legales o por orden judicial.</li>
        <li>Datos de naturaleza pública.</li>
        <li>Casos de urgencia médica o sanitaria.</li>
        <li>Tratamiento de información autorizado por la ley para fines históricos, estadísticos o científicos.</li>
        <li>Datos relacionados con el Registro Civil de las Personas.</li>
      </ul>
      <p>El titular podrá revocar su autorización en cualquier momento, mediante solicitud escrita enviada al correo electrónico de contacto de SYSPOS. La revocación de la autorización implicará la suspensión del servicio y la eliminación de los datos asociados a la cuenta del usuario.</p>
    `,
  },
  {
    title: "7. Derechos del Titular",
    content: `
      <p>De conformidad con el artículo 8 de la Ley 1581 de 2012 y el artículo 22 del Decreto 1377 de 2013, el titular de los datos personales tiene los siguientes derechos:</p>
      <ul>
        <li><strong>Derecho de Acceso:</strong> Conocer, actualizar y rectificar sus datos personales frente al Responsable del Tratamiento. Este derecho se podrá ejercer, entre otros, frente a datos parciales, inexactos, incompletos, fraccionados, que induzcan a error, o aquellos cuyo tratamiento esté expresamente prohibido o no haya sido autorizado.</li>
        <li><strong>Derecho de Actualización y Rectificación:</strong> Solicitar la actualización o corrección de sus datos personales cuando estos sean inexactos o se encuentren desactualizados.</li>
        <li><strong>Derecho de Supresión:</strong> Solicitar la eliminación de sus datos personales de las bases de datos de SYSPOS cuando: (i) considere que los mismos no están siendo tratados conforme a los principios, deberes y obligaciones previstas en la Ley 1581 de 2012; (ii) hayan dejado de ser necesarios o pertinentes para la finalidad para la cual fueron recolectados; (iii) se haya superado el periodo necesario para el cumplimiento de los fines para los que fueron recogidos.</li>
        <li><strong>Derecho a Revocar la Autorización:</strong> Revocar la autorización otorgada para el tratamiento de sus datos personales en cualquier momento.</li>
        <li><strong>Derecho de Consulta:</strong> Consultar de forma gratuita sus datos personales al menos una vez cada mes calendario, y cada vez que existan modificaciones sustanciales de la presente Política.</li>
        <li><strong>Derecho a presentar Quejas:</strong> Presentar ante la Superintendencia de Industria y Comercio (SIC) quejas por infracciones a lo dispuesto en la Ley 1581 de 2012 y las demás normas que la modifiquen, adicionen o complementen.</li>
        <li><strong>Derecho a ser Informado:</strong> Ser informado por SYSPOS, previa solicitud, respecto del uso que se le ha dado a sus datos personales.</li>
      </ul>
      <p>Para el ejercicio de cualquiera de estos derechos, el titular podrá enviar una comunicación escrita al correo electrónico <strong>mateo.florezarroyo@gmail.com</strong>, indicando su nombre completo, correo electrónico registrado en la Aplicación, descripción del derecho que desea ejercer y cualquier documento que soporte su solicitud.</p>
    `,
  },
  {
    title: "8. Procedimiento para Consultas y Reclamos",
    content: `
      <h3>8.1. Consultas</h3>
      <p>De conformidad con el artículo 14 de la Ley 1581 de 2012, los titulares o sus causahabientes podrán consultar la información personal del titular que repose en las bases de datos de SYSPOS. La consulta será atendida en un término máximo de <strong>diez (10) días hábiles</strong> contados a partir de la fecha de recibo de la misma. Cuando no fuere posible atender la consulta dentro de dicho término, se informará al interesado, expresando los motivos de la demora y señalando la fecha en que se atenderá su consulta, la cual en ningún caso podrá superar los <strong>cinco (5) días hábiles</strong> siguientes al vencimiento del primer término.</p>
      <h3>8.2. Reclamos</h3>
      <p>De conformidad con el artículo 15 de la Ley 1581 de 2012, el titular o sus causahabientes que consideren que la información contenida en una base de datos debe ser objeto de corrección, actualización o supresión, o cuando adviertan el presunto incumplimiento de cualquiera de los deberes contenidos en la ley, podrán presentar un reclamo.</p>
      <p>El reclamo deberá contener como mínimo:</p>
      <ul>
        <li>Identificación del titular (nombre completo y correo electrónico registrado).</li>
        <li>Descripción detallada de los hechos que dan lugar al reclamo.</li>
        <li>Dirección de correo electrónico para recibir la respuesta.</li>
        <li>Documentos que soporten el reclamo, si los hubiere.</li>
      </ul>
      <p>El término máximo para atender el reclamo será de <strong>quince (15) días hábiles</strong> contados a partir del día siguiente a la fecha de su recibo. Cuando no fuere posible atenderlo dentro de dicho término, se informará al interesado los motivos de la demora y la fecha en que se atenderá el reclamo, la cual en ningún caso podrá superar los <strong>ocho (8) días hábiles</strong> siguientes al vencimiento del primer término.</p>
    `,
  },
  {
    title: "9. Almacenamiento y Seguridad de los Datos",
    content: `
      <p>SYSPOS implementa medidas de seguridad técnicas, humanas y administrativas razonables y apropiadas para proteger los datos personales contra el acceso no autorizado, la alteración, divulgación o destrucción de la información.</p>
      <p>Las medidas de seguridad implementadas incluyen, entre otras:</p>
      <ul>
        <li><strong>Cifrado en tránsito:</strong> Todas las comunicaciones entre la Aplicación y los servidores se realizan mediante protocolos HTTPS/TLS, garantizando el cifrado de los datos durante su transmisión.</li>
        <li><strong>Cifrado en reposo:</strong> Los datos almacenados en los servidores están protegidos mediante cifrado estándar de la industria.</li>
        <li><strong>Autenticación segura:</strong> Se utiliza Firebase Authentication (Google LLC) para la gestión de credenciales de acceso, empleando estándares de seguridad reconocidos internacionalmente.</li>
        <li><strong>Arquitectura multi-tenant:</strong> Los datos de cada negocio se encuentran lógicamente separados mediante identificadores de tenant, impidiendo el acceso cruzado entre organizaciones.</li>
        <li><strong>Controles de acceso:</strong> Se implementan roles y permisos para garantizar que solo usuarios autorizados puedan acceder a la información del negocio.</li>
        <li><strong>Monitoreo y auditoría:</strong> Se mantienen registros de actividad para detectar y responder ante posibles incidentes de seguridad.</li>
      </ul>
      <p>Los datos personales se almacenan en servidores seguros gestionados por proveedores de infraestructura en la nube que cumplen con estándares internacionales de seguridad (ISO 27001, SOC 2). SYSPOS realizará sus mejores esfuerzos para mantener la disponibilidad y la integridad de los datos, sin embargo, no puede garantizar la disponibilidad ininterrumpida del servicio al 100%.</p>
    `,
  },
  {
    title: "10. Transferencia y Transmisión Internacional de Datos",
    content: `
      <p>SYSPOS podrá realizar transferencias y transmisiones internacionales de datos personales a proveedores de servicios tecnológicos ubicados fuera de la República de Colombia, incluyendo pero no limitándose a:</p>
      <ul>
        <li><strong>Google LLC (Firebase):</strong> Para servicios de autenticación, almacenamiento de credenciales y funcionalidades de la plataforma.</li>
        <li><strong>Proveedores de hosting e infraestructura cloud:</strong> Para el almacenamiento seguro de datos en servidores.</li>
      </ul>
      <p>Dichas transferencias se realizarán de conformidad con lo establecido en el artículo 26 de la Ley 1581 de 2012 y el Decreto 1377 de 2013, garantizando que los terceros receptores de la información cuenten con niveles adecuados de protección de datos personales, conforme a los estándares fijados por la Superintendencia de Industria y Comercio.</p>
      <p>SYSPOS celebrará los acuerdos de tratamiento de datos correspondientes con dichos proveedores, estableciendo las obligaciones en materia de confidencialidad, seguridad y tratamiento de los datos personales.</p>
    `,
  },
  {
    title: "11. Uso de Cookies y Tecnologías Similares",
    content: `
      <p>La Aplicación móvil SYSPOS no utiliza cookies de navegación web. Sin embargo, pueden utilizarse tecnologías de almacenamiento local en el dispositivo para mejorar la experiencia del usuario (como tokens de sesión para mantener la autenticación activa). Estos datos de almacenamiento local no se comparten con terceros y se eliminan automáticamente al cerrar sesión o desinstalar la Aplicación.</p>
    `,
  },
  {
    title: "12. Menores de Edad",
    content: `
      <p>SYSPOS es una aplicación de gestión empresarial dirigida exclusivamente a personas mayores de edad. No se recopilan datos personales de menores de edad de forma intencional. De conformidad con el artículo 7 de la Ley 1581 de 2012, queda proscrito el tratamiento de datos personales de niños, niñas y adolescentes, salvo aquellos datos que sean de naturaleza pública.</p>
      <p>Si SYSPOS identifica que se han recopilado datos de un menor de edad sin la debida autorización de su representante legal, procederá a eliminarlos de inmediato.</p>
    `,
  },
  {
    title: "13. Vigencia y Modificaciones",
    content: `
      <p>La presente Política de Privacidad entra en vigencia a partir de su publicación y permanecerá vigente mientras SYSPOS continúe operando y tratando datos personales.</p>
      <p>SYSPOS se reserva el derecho de modificar la presente Política en cualquier momento. Cualquier cambio sustancial será notificado a los usuarios a través de la Aplicación o por correo electrónico antes de su entrada en vigencia. El uso continuado de la Aplicación después de la notificación de cambios constituirá la aceptación de las modificaciones realizadas.</p>
      <p>Los datos personales serán conservados durante el tiempo que sea necesario para cumplir con las finalidades descritas en esta Política, y durante el periodo adicional exigido por obligaciones legales o contractuales aplicables. Una vez transcurrido dicho periodo, los datos serán eliminados de forma segura o anonimizados de manera irreversible.</p>
    `,
  },
  {
    title: "14. Legislación Aplicable y Jurisdicción",
    content: `
      <p>La presente Política de Privacidad se rige por las leyes de la República de Colombia, incluyendo pero no limitándose a:</p>
      <ul>
        <li>Constitución Política de Colombia (Artículo 15 — Derecho a la intimidad y habeas data).</li>
        <li>Ley Estatutaria 1581 de 2012 — Régimen General de Protección de Datos Personales.</li>
        <li>Decreto 1377 de 2013 — Reglamentario de la Ley 1581 de 2012.</li>
        <li>Decreto Único Reglamentario 1074 de 2015 (Título 2, Capítulo 25 y 26).</li>
        <li>Circular Externa 002 de 2015 de la Superintendencia de Industria y Comercio.</li>
      </ul>
      <p>Para cualquier controversia derivada de la interpretación o aplicación de la presente Política, las partes se someterán a la jurisdicción de los tribunales competentes de la República de Colombia.</p>
      <p>La autoridad de protección de datos competente es la <strong>Superintendencia de Industria y Comercio (SIC)</strong>, con sede en Bogotá D.C., Colombia.</p>
    `,
  },
  {
    title: "15. Contacto",
    content: `
      <p>Para ejercer sus derechos como titular de datos personales, presentar consultas, reclamos, peticiones de actualización, rectificación o supresión de datos, o para cualquier inquietud relacionada con la presente Política de Privacidad, puede comunicarse a través de:</p>
      <ul>
        <li><strong>Correo electrónico:</strong> mateo.florezarroyo@gmail.com</li>
        <li><strong>Asunto sugerido:</strong> "Protección de Datos Personales — SYSPOS"</li>
      </ul>
      <p>SYSPOS se compromete a atender todas las solicitudes en los plazos legales establecidos por la Ley 1581 de 2012 y sus decretos reglamentarios.</p>
      <p><em>Última actualización: Marzo 2026.</em></p>
    `,
  },
];

export const termsOfUse: LegalSection[] = [
  {
    title: "1. Aceptación de los Términos",
    content: `
      <p>Los presentes Términos y Condiciones de Uso (en adelante, los "Términos") regulan el acceso y uso de la aplicación móvil SYSPOS (en adelante, la "Aplicación"), desarrollada y operada por SYSPOS (en adelante, el "Prestador").</p>
      <p>Al descargar, instalar, registrarse o utilizar la Aplicación, el usuario (en adelante, el "Usuario") declara haber leído, comprendido y aceptado de forma íntegra y sin reservas los presentes Términos. Si el Usuario no está de acuerdo con alguno de los términos aquí establecidos, deberá abstenerse de utilizar la Aplicación.</p>
      <p>El uso de la Aplicación implica la aceptación plena de la Política de Privacidad, la Política de Tratamiento de Datos y cualquier otra política o documento que forme parte integrante de estos Términos.</p>
    `,
  },
  {
    title: "2. Descripción del Servicio",
    content: `
      <p>SYSPOS es una aplicación móvil de gestión empresarial diseñada para pequeños y medianos negocios en Colombia y Latinoamérica. La Aplicación ofrece las siguientes funcionalidades principales:</p>
      <ul>
        <li><strong>Punto de Venta (POS):</strong> Flujo de checkout para el registro de ventas, aplicación de descuentos, gestión de múltiples métodos de pago y generación de recibos digitales.</li>
        <li><strong>Gestión de Inventario:</strong> Control de productos, variantes, presentaciones, stock, alertas de stock bajo, fechas de vencimiento, categorías, marcas, proveedores y repartidores.</li>
        <li><strong>Flujo de Caja:</strong> Apertura y cierre de sesiones de caja, registro de movimientos de entrada y salida de dinero, y arqueos de caja.</li>
        <li><strong>Dashboard:</strong> Panel de control con métricas de ventas, ganancias, productos más vendidos y resumen del rendimiento del negocio.</li>
        <li><strong>Cuentas por Cobrar:</strong> Seguimiento de créditos otorgados a clientes, gestión de pagos parciales y saldos pendientes.</li>
        <li><strong>Configuración de Impuestos:</strong> Administración de impuestos aplicables a productos según la normatividad tributaria vigente.</li>
      </ul>
      <p>SYSPOS opera bajo una arquitectura multi-tenant, lo que significa que los datos de cada negocio se encuentran lógicamente separados e independientes de los datos de otros negocios.</p>
    `,
  },
  {
    title: "3. Requisitos para el Uso",
    content: `
      <p>Para utilizar la Aplicación, el Usuario debe cumplir con los siguientes requisitos:</p>
      <ul>
        <li>Ser mayor de edad según la legislación colombiana (18 años cumplidos).</li>
        <li>Contar con capacidad legal para celebrar contratos y obligarse conforme a la legislación vigente.</li>
        <li>Disponer de un dispositivo móvil compatible con la Aplicación (Android o iOS) y conexión a internet.</li>
        <li>Proporcionar información veraz, actual y completa durante el proceso de registro.</li>
        <li>Mantener la confidencialidad de sus credenciales de acceso (correo electrónico y contraseña).</li>
      </ul>
      <p>El Usuario es el único responsable de toda la actividad que se realice a través de su cuenta. SYSPOS no será responsable por el uso no autorizado de la cuenta del Usuario derivado de la negligencia en la custodia de sus credenciales.</p>
    `,
  },
  {
    title: "4. Registro y Cuenta de Usuario",
    content: `
      <p>Para acceder a las funcionalidades de la Aplicación, el Usuario deberá crear una cuenta proporcionando los datos solicitados durante el proceso de registro. Al registrarse, el Usuario se compromete a:</p>
      <ul>
        <li>Proporcionar información veraz, completa y actualizada.</li>
        <li>No utilizar identidades falsas ni suplantar la identidad de terceros.</li>
        <li>Mantener actualizada la información de su cuenta.</li>
        <li>Custodiar de forma diligente sus credenciales de acceso.</li>
        <li>Notificar inmediatamente a SYSPOS cualquier uso no autorizado de su cuenta o cualquier violación de seguridad.</li>
      </ul>
      <p>SYSPOS se reserva el derecho de suspender o cancelar cuentas de usuario que incumplan los presentes Términos, sin previo aviso y sin que ello genere derecho a indemnización alguna.</p>
    `,
  },
  {
    title: "5. Uso Aceptable de la Aplicación",
    content: `
      <p>El Usuario se compromete a utilizar la Aplicación de manera lícita, conforme a la legislación colombiana vigente, las buenas costumbres y el orden público. Queda expresamente prohibido:</p>
      <ul>
        <li>Utilizar la Aplicación para fines ilegales, fraudulentos o que atenten contra los derechos de terceros.</li>
        <li>Intentar acceder a áreas restringidas de la Aplicación, a los sistemas o redes de SYSPOS, o a los datos de otros usuarios.</li>
        <li>Reproducir, copiar, distribuir, modificar, descompilar, realizar ingeniería inversa o crear obras derivadas de la Aplicación o su código fuente.</li>
        <li>Transmitir virus, malware o cualquier tipo de código malicioso a través de la Aplicación.</li>
        <li>Utilizar la Aplicación de manera que pueda dañar, sobrecargar o deteriorar los servidores o la infraestructura tecnológica de SYSPOS.</li>
        <li>Registrar información falsa o engañosa sobre productos, precios, inventario o transacciones comerciales.</li>
        <li>Utilizar la Aplicación para evadir obligaciones tributarias o fiscales.</li>
        <li>Transferir, ceder o sublicenciar la cuenta de usuario a terceros sin autorización previa de SYSPOS.</li>
      </ul>
      <p>El incumplimiento de estas obligaciones podrá dar lugar a la suspensión temporal o definitiva de la cuenta del Usuario, sin perjuicio de las acciones legales que correspondan.</p>
    `,
  },
  {
    title: "6. Propiedad Intelectual",
    content: `
      <p>Todos los derechos de propiedad intelectual e industrial sobre la Aplicación SYSPOS, incluyendo pero no limitándose a su código fuente, diseño gráfico, interfaz de usuario, logotipos, marcas, nombres comerciales, base de datos, textos, imágenes, iconos, algoritmos, arquitectura de software y demás elementos que componen la Aplicación, son propiedad exclusiva de SYSPOS y están protegidos por la legislación colombiana e internacional en materia de propiedad intelectual, incluyendo la <strong>Ley 23 de 1982</strong> (Ley de Derechos de Autor), la <strong>Decisión Andina 351 de 1993</strong> y demás normas aplicables.</p>
      <p>El Usuario reconoce que el uso de la Aplicación no le confiere ningún derecho de propiedad sobre la misma ni sobre sus componentes. Se concede al Usuario una licencia limitada, no exclusiva, intransferible y revocable para usar la Aplicación conforme a los presentes Términos.</p>
      <p>Queda expresamente prohibida la reproducción, distribución, comunicación pública, transformación o cualquier otra forma de explotación de la Aplicación o sus contenidos sin la autorización previa, expresa y por escrito de SYSPOS.</p>
    `,
  },
  {
    title: "7. Disponibilidad del Servicio y Limitaciones",
    content: `
      <p>SYSPOS realizará sus mejores esfuerzos para mantener la Aplicación disponible de forma continua. No obstante, el Usuario reconoce y acepta que:</p>
      <ul>
        <li>La Aplicación puede experimentar interrupciones temporales por mantenimiento programado, actualizaciones o causas de fuerza mayor.</li>
        <li>SYSPOS no garantiza la disponibilidad ininterrumpida del servicio ni la ausencia de errores.</li>
        <li>Las funcionalidades de la Aplicación pueden ser modificadas, actualizadas o descontinuadas en cualquier momento, previa notificación razonable a los usuarios.</li>
        <li>La calidad del servicio puede verse afectada por factores externos como la conexión a internet del Usuario, las características de su dispositivo o la disponibilidad de servicios de terceros.</li>
      </ul>
      <p>SYSPOS no será responsable por los daños o perjuicios que se deriven de la falta de disponibilidad temporal del servicio, salvo en los casos de dolo o culpa grave imputable directamente a SYSPOS.</p>
    `,
  },
  {
    title: "8. Limitación de Responsabilidad",
    content: `
      <p>En la máxima medida permitida por la legislación colombiana, SYSPOS no será responsable por:</p>
      <ul>
        <li>Daños directos, indirectos, incidentales, especiales, consecuenciales o punitivos derivados del uso o la imposibilidad de uso de la Aplicación.</li>
        <li>Pérdida de datos, beneficios, ingresos, oportunidades de negocio o cualquier otro tipo de pérdida económica.</li>
        <li>Errores u omisiones en la información registrada por el Usuario en la Aplicación.</li>
        <li>Decisiones comerciales, financieras o tributarias tomadas por el Usuario con base en la información proporcionada por la Aplicación.</li>
        <li>Actos de terceros, incluyendo ataques informáticos, interceptación de datos o cualquier otra actividad ilícita realizada por terceros.</li>
        <li>Fallas en servicios de terceros utilizados por la Aplicación (como proveedores de autenticación, hosting o conectividad).</li>
      </ul>
      <p>Se recomienda al Usuario mantener copias de respaldo de su información crítica de negocio de forma independiente a la Aplicación.</p>
    `,
  },
  {
    title: "9. Indemnización",
    content: `
      <p>El Usuario se compromete a indemnizar y mantener indemne a SYSPOS, sus desarrolladores, colaboradores y representantes, frente a cualquier reclamación, demanda, acción judicial, pérdida, responsabilidad, daño, costo o gasto (incluyendo honorarios razonables de abogados) que surja de o esté relacionado con:</p>
      <ul>
        <li>El uso de la Aplicación por parte del Usuario en contravención de los presentes Términos.</li>
        <li>La violación de cualquier ley, regulación o derecho de terceros por parte del Usuario.</li>
        <li>La información proporcionada por el Usuario que resulte falsa, inexacta o engañosa.</li>
        <li>El uso negligente o indebido de la cuenta del Usuario.</li>
      </ul>
    `,
  },
  {
    title: "10. Suspensión y Terminación",
    content: `
      <p>SYSPOS podrá suspender o terminar el acceso del Usuario a la Aplicación en cualquier momento y sin previo aviso en los siguientes casos:</p>
      <ul>
        <li>Incumplimiento de los presentes Términos por parte del Usuario.</li>
        <li>Uso ilícito, fraudulento o abusivo de la Aplicación.</li>
        <li>Solicitud del propio Usuario.</li>
        <li>Requerimiento de autoridad competente.</li>
        <li>Razones de seguridad que así lo justifiquen.</li>
      </ul>
      <p>El Usuario podrá terminar su relación con SYSPOS en cualquier momento eliminando su cuenta. Tras la terminación, SYSPOS procederá a eliminar los datos del Usuario en los plazos establecidos en la Política de Privacidad, salvo que exista una obligación legal de conservarlos.</p>
    `,
  },
  {
    title: "11. Modificaciones a los Términos",
    content: `
      <p>SYSPOS se reserva el derecho de modificar los presentes Términos en cualquier momento. Las modificaciones serán notificadas a los usuarios a través de la Aplicación o por correo electrónico con una antelación razonable antes de su entrada en vigencia.</p>
      <p>El uso continuado de la Aplicación después de la notificación de las modificaciones constituirá la aceptación tácita de los nuevos Términos. Si el Usuario no está de acuerdo con las modificaciones, deberá cesar el uso de la Aplicación y solicitar la eliminación de su cuenta.</p>
    `,
  },
  {
    title: "12. Legislación Aplicable y Resolución de Controversias",
    content: `
      <p>Los presentes Términos se rigen e interpretan de conformidad con las leyes de la República de Colombia.</p>
      <p>Para la resolución de cualquier controversia derivada de la interpretación, cumplimiento o ejecución de los presentes Términos, las partes acuerdan someterse en primer lugar a mecanismos alternativos de resolución de conflictos (mediación o conciliación). En caso de no llegar a un acuerdo, las partes se someterán a la jurisdicción de los tribunales competentes de la República de Colombia.</p>
      <p>En materia de protección al consumidor, el Usuario podrá acudir ante la <strong>Superintendencia de Industria y Comercio (SIC)</strong> para presentar las quejas, peticiones o reclamos que considere pertinentes.</p>
    `,
  },
  {
    title: "13. Disposiciones Generales",
    content: `
      <ul>
        <li><strong>Totalidad del Acuerdo:</strong> Los presentes Términos, junto con la Política de Privacidad y la Política de Tratamiento de Datos, constituyen el acuerdo completo entre el Usuario y SYSPOS con respecto al uso de la Aplicación.</li>
        <li><strong>Independencia de Cláusulas:</strong> Si alguna disposición de los presentes Términos fuere declarada nula o inaplicable por un tribunal competente, las demás disposiciones continuarán en pleno vigor y efecto.</li>
        <li><strong>Renuncia:</strong> La omisión o demora de SYSPOS en ejercer cualquier derecho previsto en los presentes Términos no constituirá una renuncia al mismo.</li>
        <li><strong>Cesión:</strong> El Usuario no podrá ceder ni transferir sus derechos u obligaciones bajo los presentes Términos sin el consentimiento previo y por escrito de SYSPOS.</li>
        <li><strong>Idioma:</strong> En caso de discrepancia entre versiones en diferentes idiomas de los presentes Términos, prevalecerá la versión en español.</li>
      </ul>
      <p><em>Última actualización: Marzo 2026.</em></p>
    `,
  },
];

export const dataPolicy: LegalSection[] = [
  {
    title: "1. Introducción",
    content: `
      <p>La presente Política de Tratamiento de Datos Personales (en adelante, la "Política") establece los lineamientos, principios y procedimientos que SYSPOS adopta para el tratamiento de los datos personales de sus usuarios, en cumplimiento de la <strong>Ley Estatutaria 1581 de 2012</strong>, el <strong>Decreto 1377 de 2013</strong>, el <strong>Decreto Único Reglamentario 1074 de 2015</strong> y demás normatividad vigente en materia de protección de datos personales en la República de Colombia.</p>
      <p>Esta Política complementa y debe leerse en conjunto con la Política de Privacidad y los Términos y Condiciones de Uso de la Aplicación SYSPOS.</p>
    `,
  },
  {
    title: "2. Principios Rectores del Tratamiento",
    content: `
      <p>SYSPOS se compromete a tratar los datos personales de sus usuarios de conformidad con los siguientes principios establecidos en el artículo 4 de la Ley 1581 de 2012:</p>
      <ul>
        <li><strong>Principio de Legalidad:</strong> El tratamiento de datos personales se realizará conforme a las disposiciones legales vigentes y demás disposiciones que la desarrollen.</li>
        <li><strong>Principio de Finalidad:</strong> El tratamiento obedecerá a una finalidad legítima, la cual será informada al titular de manera previa.</li>
        <li><strong>Principio de Libertad:</strong> El tratamiento solo podrá ejercerse con el consentimiento previo, expreso e informado del titular. Los datos personales no podrán ser obtenidos o divulgados sin previa autorización, o en ausencia de mandato legal o judicial.</li>
        <li><strong>Principio de Veracidad o Calidad:</strong> La información sujeta a tratamiento debe ser veraz, completa, exacta, actualizada, comprobable y comprensible.</li>
        <li><strong>Principio de Transparencia:</strong> En el tratamiento debe garantizarse el derecho del titular a obtener información acerca de la existencia de datos que le conciernan.</li>
        <li><strong>Principio de Acceso y Circulación Restringida:</strong> El tratamiento se sujeta a los límites que se derivan de la naturaleza de los datos personales. Solo podrán ser accedidos por personas autorizadas.</li>
        <li><strong>Principio de Seguridad:</strong> La información sujeta a tratamiento se deberá manejar con las medidas técnicas, humanas y administrativas que sean necesarias para otorgar seguridad a los registros.</li>
        <li><strong>Principio de Confidencialidad:</strong> Todas las personas que intervengan en el tratamiento de datos personales están obligadas a garantizar la reserva de la información.</li>
      </ul>
    `,
  },
  {
    title: "3. Recolección de Datos",
    content: `
      <p>SYSPOS recolecta datos personales a través de los siguientes canales:</p>
      <ul>
        <li><strong>Registro en la Aplicación:</strong> Al crear una cuenta, el Usuario proporciona su correo electrónico, nombre y datos básicos del negocio.</li>
        <li><strong>Uso de la Aplicación:</strong> Durante la utilización de las funcionalidades de la Aplicación, se generan y almacenan datos relativos a productos, ventas, transacciones, inventario, flujo de caja y cuentas por cobrar.</li>
        <li><strong>Comunicaciones:</strong> Cuando el Usuario se comunica con SYSPOS a través del correo electrónico de soporte o cualquier otro canal de atención.</li>
      </ul>
      <p>La recolección de datos se limita estrictamente a la información necesaria para la prestación del servicio. SYSPOS aplica el principio de minimización de datos, recopilando únicamente los datos personales que resulten adecuados, pertinentes y limitados a lo necesario en relación con las finalidades para las que son tratados.</p>
      <p>En ningún caso SYSPOS solicitará al Usuario datos financieros como números de tarjetas de crédito, cuentas bancarias o cualquier otra información financiera sensible, ya que la Aplicación no procesa pagos electrónicos.</p>
    `,
  },
  {
    title: "4. Uso de los Datos",
    content: `
      <p>Los datos personales recolectados por SYSPOS serán utilizados exclusivamente para las finalidades previamente informadas y autorizadas por el titular, las cuales se detallan en la Política de Privacidad.</p>
      <p>Específicamente, los datos se utilizan para:</p>
      <ul>
        <li>Prestar y mejorar los servicios ofrecidos por la Aplicación.</li>
        <li>Gestionar la relación contractual con el Usuario.</li>
        <li>Generar reportes y análisis del negocio del Usuario dentro de la Aplicación.</li>
        <li>Garantizar la seguridad de la plataforma y prevenir fraudes.</li>
        <li>Cumplir con obligaciones legales y regulatorias.</li>
        <li>Enviar comunicaciones sobre actualizaciones o cambios en el servicio.</li>
      </ul>
      <p><strong>SYSPOS no utiliza los datos personales de sus usuarios para fines publicitarios, de perfilamiento comercial, ni los comparte con terceros con fines de marketing.</strong> Los datos del negocio del Usuario (inventario, ventas, flujo de caja) son tratados como información confidencial y no son accesibles por otros usuarios de la plataforma.</p>
    `,
  },
  {
    title: "5. Almacenamiento y Conservación",
    content: `
      <p>Los datos personales serán almacenados y conservados de acuerdo con los siguientes criterios:</p>
      <ul>
        <li><strong>Periodo de conservación:</strong> Los datos se conservarán mientras la cuenta del Usuario se encuentre activa y durante el periodo posterior que sea necesario para cumplir con las finalidades del tratamiento, obligaciones legales, fiscales o contractuales.</li>
        <li><strong>Eliminación:</strong> Una vez el Usuario solicite la eliminación de su cuenta, los datos serán eliminados de forma segura en un plazo máximo de treinta (30) días hábiles, salvo que exista una obligación legal que exija su conservación por un periodo adicional.</li>
        <li><strong>Datos anonimizados:</strong> SYSPOS podrá conservar datos anonimizados de forma irreversible con fines estadísticos y de mejora del servicio, sin que estos permitan la identificación del titular.</li>
      </ul>
      <p>Los datos se almacenan en servidores seguros con medidas de protección que incluyen cifrado en tránsito (TLS/SSL) y en reposo, controles de acceso basados en roles, monitoreo continuo y copias de seguridad periódicas.</p>
    `,
  },
  {
    title: "6. Seguridad de la Información",
    content: `
      <p>SYSPOS implementa un programa integral de seguridad de la información que incluye:</p>
      <h3>6.1. Medidas Técnicas</h3>
      <ul>
        <li>Cifrado de datos en tránsito mediante protocolos HTTPS/TLS.</li>
        <li>Cifrado de datos en reposo en los servidores de almacenamiento.</li>
        <li>Autenticación segura mediante Firebase Authentication (tokens JWT).</li>
        <li>Arquitectura multi-tenant con aislamiento lógico de datos entre organizaciones.</li>
        <li>Firewalls y sistemas de detección de intrusiones.</li>
        <li>Copias de seguridad periódicas con almacenamiento redundante.</li>
      </ul>
      <h3>6.2. Medidas Administrativas</h3>
      <ul>
        <li>Políticas internas de seguridad y tratamiento de datos personales.</li>
        <li>Control de acceso basado en roles y principio de privilegio mínimo.</li>
        <li>Revisión periódica de permisos y accesos.</li>
        <li>Procedimientos de respuesta ante incidentes de seguridad.</li>
      </ul>
      <h3>6.3. Notificación de Incidentes</h3>
      <p>En caso de un incidente de seguridad que comprometa la confidencialidad, integridad o disponibilidad de los datos personales, SYSPOS procederá a:</p>
      <ul>
        <li>Contener y mitigar el incidente de forma inmediata.</li>
        <li>Notificar a los titulares afectados y a la Superintendencia de Industria y Comercio en los términos establecidos por la ley.</li>
        <li>Documentar el incidente y las medidas correctivas adoptadas.</li>
      </ul>
    `,
  },
  {
    title: "7. Compartición de Datos con Terceros",
    content: `
      <p>SYSPOS podrá compartir datos personales con terceros únicamente en los siguientes casos:</p>
      <ul>
        <li><strong>Proveedores de servicios tecnológicos:</strong> Terceros que prestan servicios esenciales para el funcionamiento de la Aplicación (autenticación, almacenamiento en la nube, infraestructura). Estos proveedores actúan como encargados del tratamiento y están sujetos a obligaciones de confidencialidad y seguridad.</li>
        <li><strong>Obligación legal:</strong> Cuando exista un requerimiento de autoridad competente o una obligación legal que así lo exija.</li>
        <li><strong>Consentimiento del titular:</strong> Cuando el titular haya otorgado su autorización expresa para compartir sus datos con un tercero específico.</li>
        <li><strong>Protección de derechos:</strong> Cuando sea necesario para proteger los derechos, la propiedad o la seguridad de SYSPOS, sus usuarios o terceros.</li>
      </ul>
      <p>En ningún caso SYSPOS venderá, arrendará o comercializará los datos personales de sus usuarios a terceros.</p>
    `,
  },
  {
    title: "8. Canales de Atención",
    content: `
      <p>Para cualquier solicitud relacionada con el tratamiento de datos personales, el titular podrá comunicarse a través de:</p>
      <ul>
        <li><strong>Correo electrónico:</strong> mateo.florezarroyo@gmail.com</li>
        <li><strong>Horario de atención:</strong> Lunes a viernes, de 8:00 a.m. a 6:00 p.m. (hora Colombia, GMT-5).</li>
      </ul>
      <p>Las consultas serán atendidas en un plazo máximo de diez (10) días hábiles, y los reclamos en un plazo máximo de quince (15) días hábiles, conforme a lo establecido en la Ley 1581 de 2012.</p>
      <p><em>Última actualización: Marzo 2026.</em></p>
    `,
  },
];
