import { useMutation } from '@tanstack/react-query'

import { GetProjectByIdSlice } from '@entities/slices/projects'

import { EQueryValues } from '@shared/enums/query'

import type { UseMutationResult } from '@tanstack/react-query'

import type { IProject } from '@shared/interface/projects'

const useMutateProjectByIdCase = (): UseMutationResult<IProject, Error, string> => {
    const execute = async (id: string): Promise<IProject> => {
        return GetProjectByIdSlice(id)
    }

    return useMutation({ mutationFn: execute, mutationKey: [EQueryValues.GetProjectById]})
}

export { useMutateProjectByIdCase }
