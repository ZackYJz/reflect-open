import type { ReactElement } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Check } from 'lucide-react'
import { errorMessage, type AgentSkillStatus } from '@reflect/core'
import { SettingsField } from '@/components/settings/field.tsx'
import { SettingsSection } from '@/components/settings/section.tsx'
import { Button } from '@/components/ui/button.tsx'
import { mutationKeys, mutationScopeIds, queryKeys } from '@/lib/query-client.ts'
import { useGraphInfo } from '@/providers/graph-provider.tsx'
import { useT } from '@/providers/language-provider.tsx'
import { useCoreServices } from '@/services/services-provider.tsx'

interface AgentSkillAction {
  action: 'install' | 'uninstall'
  root: string
  /**
   * The file generation of the graph the action was requested in.
   */
  generation: number
}

/**
 * Settings → Agents: one-click install of a per-graph agent skill under
 * `~/.agents/skills/`. The skill is named after the graph and teaches coding
 * agents (Claude Code and friends) to read this graph through the bundled
 * `reflect` CLI. macOS desktop only, like the iCloud section, the navigator
 * hides the entry through the same gate (see use-visible-settings-sections).
 */
export function AgentsSection(): ReactElement | null {
  const t = useT()
  const graph = useGraphInfo()
  const { agentSkill, platform, graphSession } = useCoreServices()
  const queryClient = useQueryClient()
  const queryKey = queryKeys.agentSkill.status(graph?.root)
  const { data: status } = useQuery({
    queryKey,
    queryFn: () => agentSkill.status(),
    enabled: platform.isMacosDesktop && graph !== null,
  })
  const mutation = useMutation({
    mutationKey: mutationKeys.agentSkill.write(graph?.root),
    scope: { id: mutationScopeIds.agentSkillWrite(graph?.root) },
    mutationFn: async (variables: AgentSkillAction): Promise<AgentSkillStatus> => {
      if (graphSession.get().session?.generation !== variables.generation) {
        throw new Error(t('settings.agents.graphChanged'))
      }
      return variables.action === 'uninstall'
        ? await agentSkill.uninstall()
        : await agentSkill.install()
    },
    onSuccess: (nextStatus, variables) => {
      queryClient.setQueryData(queryKeys.agentSkill.status(variables.root), nextStatus)
    },
  })

  if (!platform.isMacosDesktop || graph === null) {
    return null
  }

  const installed = status?.installState === 'current'
  const isCurrentMutation = mutation.variables?.root === graph.root
  const actionPending = isCurrentMutation && mutation.isPending
  const actionError =
    isCurrentMutation && mutation.error !== null ? errorMessage(mutation.error) : null
  const mutate = (action: AgentSkillAction['action']): void => {
    mutation.mutate({ action, root: graph.root, generation: graph.generation })
  }
  return (
    <SettingsSection id="agents">
      <SettingsField
        legend={t('settings.agents.legend')}
        description={t('settings.agents.description', { name: graph.name })}
      >
        {status !== undefined ? (
          <div className="mt-2 flex flex-col gap-2">
            <p className="truncate font-mono text-xs text-text-muted" title={status.skillPath}>
              {status.skillPath}
            </p>
            {status.installState === 'conflict' ? (
              <p className="text-xs text-destructive">{t('settings.agents.conflict')}</p>
            ) : (
              <div className="flex items-center gap-2">
                {installed ? (
                  <span className="inline-flex items-center gap-1 text-xs text-text-secondary">
                    <Check aria-hidden className="size-3.5" />
                    {t('settings.agents.installed')}
                  </span>
                ) : (
                  <Button size="xs" disabled={actionPending} onClick={() => mutate('install')}>
                    {status.installState === 'stale'
                      ? t('settings.agents.updateSkill')
                      : t('settings.agents.installSkill')}
                  </Button>
                )}
                {status.installState !== 'missing' ? (
                  <Button
                    size="xs"
                    variant="outline"
                    disabled={actionPending}
                    onClick={() => mutate('uninstall')}
                  >
                    {t('common.remove')}
                  </Button>
                ) : null}
              </div>
            )}
            {actionError !== null ? (
              <p className="text-xs text-destructive">{actionError}</p>
            ) : null}
          </div>
        ) : null}
      </SettingsField>
    </SettingsSection>
  )
}
