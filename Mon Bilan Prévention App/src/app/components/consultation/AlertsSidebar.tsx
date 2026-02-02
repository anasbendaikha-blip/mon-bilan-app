import { useAppStore } from '@/store/useAppStore';
import { AGE_BRACKETS, RED_FLAGS, PHRASES_TYPES, RESSOURCES } from '@/data/constants';
import { Badge } from '@/app/components/ui/badge';
import { ScrollArea } from '@/app/components/ui/scroll-area';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/app/components/ui/accordion';
import { AlertTriangle, Target, MessageSquare, BookOpen } from 'lucide-react';

export function AlertsSidebar() {
  const { ageBracket, alertes, consultationPhase } = useAppStore();

  if (!ageBracket) return null;

  const bracketData = AGE_BRACKETS[ageBracket];
  const priorityAlertes = alertes.filter(a => a.priorite);
  const normalAlertes = alertes.filter(a => !a.priorite && !a.isRedFlag);
  const redFlagAlertes = alertes.filter(a => a.isRedFlag);

  return (
    <div className="space-y-4">
      {/* Focus Priorities */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-5 h-5" style={{ color: bracketData.color }} />
          <h3 className="font-semibold">Focus {bracketData.label}</h3>
        </div>
        <ul className="space-y-1 text-sm">
          {bracketData.focusPrioritaires.map((focus, i) => (
            <li key={i} className="flex items-start gap-2">
              <span className="text-gray-400">•</span>
              <span>{focus}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Red Flags */}
      {redFlagAlertes.length > 0 && (
        <div className="bg-red-50 border-2 border-red-500 rounded-lg shadow p-4 animate-pulse">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <h3 className="font-bold text-red-900">🚨 DRAPEAUX ROUGES</h3>
          </div>
          <div className="space-y-2">
            {redFlagAlertes.map((alerte) => (
              <div key={alerte.id} className="bg-white p-2 rounded text-sm">
                <div className="font-semibold text-red-900">{alerte.label}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Standard Red Flags Reference */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center gap-2 mb-3">
          <AlertTriangle className="w-5 h-5 text-orange-600" />
          <h3 className="font-semibold text-sm">Drapeaux rouges</h3>
        </div>
        <ScrollArea className="h-40">
          <div className="space-y-2 text-xs">
            {RED_FLAGS.map((flag, i) => (
              <div key={i} className="border-l-2 border-orange-400 pl-2">
                <div className="font-semibold">{flag.condition}</div>
                <div className="text-gray-600">{flag.action}</div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Alerts */}
      <div className="bg-white rounded-lg shadow p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold">⚠️ Alertes</h3>
          <Badge variant="secondary">{alertes.filter(a => !a.isRedFlag).length}</Badge>
        </div>
        
        {priorityAlertes.length > 0 && (
          <div className="mb-3">
            <div className="text-xs font-semibold text-gray-500 mb-2">PRIORITÉS</div>
            {priorityAlertes.map((alerte) => (
              <div
                key={alerte.id}
                className="mb-2 p-2 rounded"
                style={{ 
                  backgroundColor: alerte.priorite === 1 ? '#FEF3C7' : '#E0E7FF',
                  borderLeft: `3px solid ${alerte.priorite === 1 ? '#F59E0B' : '#8B5CF6'}`,
                }}
              >
                <div className="flex items-center gap-2">
                  <Badge variant={alerte.priorite === 1 ? 'default' : 'secondary'}>
                    P{alerte.priorite}
                  </Badge>
                  <span className="text-sm font-medium">{alerte.label}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {normalAlertes.length > 0 ? (
          <ScrollArea className="h-48">
            <div className="space-y-2">
              {normalAlertes.map((alerte) => (
                <div
                  key={alerte.id}
                  className="text-sm p-2 bg-gray-50 rounded border-l-2 border-orange-400"
                >
                  {alerte.label}
                </div>
              ))}
            </div>
          </ScrollArea>
        ) : (
          <p className="text-sm text-gray-500 text-center py-4">
            Aucune alerte détectée
          </p>
        )}
      </div>

      {/* Phrases Types */}
      <Accordion type="single" collapsible className="bg-white rounded-lg shadow">
        <AccordionItem value="phrases">
          <AccordionTrigger className="px-4 hover:no-underline">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4" />
              <span className="text-sm font-semibold">💬 Phrases types</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="px-4 pb-4">
            <div className="space-y-3 text-xs">
              {Object.entries(PHRASES_TYPES).map(([key, phrases]) => (
                <div key={key}>
                  <div className="font-semibold text-gray-700 mb-1 capitalize">
                    {key}
                  </div>
                  <ul className="space-y-1 text-gray-600">
                    {phrases.map((phrase, i) => (
                      <li key={i} className="pl-2 border-l-2 border-gray-200">
                        "{phrase}"
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>

      {/* Resources (visible in phase 2) */}
      {consultationPhase === 2 && priorityAlertes.length > 0 && (
        <div className="bg-white rounded-lg shadow p-4">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4" />
            <h3 className="font-semibold text-sm">📚 Ressources</h3>
          </div>
          <div className="space-y-3 text-xs">
            {priorityAlertes.map((alerte) => {
              const ressources = RESSOURCES[alerte.type];
              if (!ressources) return null;
              return (
                <div key={alerte.id} className="border-t pt-2 first:border-t-0 first:pt-0">
                  <div className="font-semibold mb-1">{alerte.label}</div>
                  {ressources.numeros.length > 0 && (
                    <div className="text-gray-600">
                      📞 {ressources.numeros[0].nom} : {ressources.numeros[0].tel}
                    </div>
                  )}
                  {ressources.sites.length > 0 && (
                    <div className="text-gray-600">
                      🌐 {ressources.sites[0]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
